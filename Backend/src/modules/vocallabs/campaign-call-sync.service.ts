import { withVocallabsAuth } from '../../providers/rylo/rylo.agents.js';
import { logRyloCall, readRyloCallLink } from '../../providers/rylo/rylo.call-lookup.js';
import { RYLO_API_BASE_URL, ryloCallTimelineUrl } from '../../providers/rylo/rylo.config.js';
import {
  forwardCallResultToClient,
  updateClientWebhookDeliveryPayload,
} from './client-api-forward.service.js';
import { ClientWebhookDeliveryModel } from './client-webhook-delivery.model.js';
import { setCampaignContactCallStatus } from './campaign-contacts.js';
import type { HuntloCallSource } from './client-api-transform.service.js';
import { syncVocallabsAccounts } from './vocallabs-account-sync.service.js';
import { getAccountForCampaign, runInAccount } from './vocallabs-account.service.js';
import { VocallabsCampaignContactModel } from './vocallabs-campaign-contact.model.js';
import { VocallabsCampaignModel } from './vocallabs-campaign.model.js';

const ACTIVE_STATUSES = [
  'call initiated',
  'initiated',
  'queued',
  'ringing',
  'in progress',
  'in-progress',
  'ongoing',
  'answered',
];

const LOOKBACK_MS = 24 * 60 * 60 * 1000;
const SYNC_INTERVAL_MS = 30_000;

type TimelineCall = {
  createdAt: number;
  status: string;
  duration: number | null;
};

type QueueCall = {
  callId: string;
  queueId: string;
  status: string;
};

function isTerminal(status: string): boolean {
  const value = status.trim().toLowerCase();
  return Boolean(value) && !ACTIVE_STATUSES.includes(value);
}

function readTimeline(body: unknown): TimelineCall[] {
  const rows =
    body && typeof body === 'object'
      ? (body as { data?: { vocallabs_calls?: unknown } }).data?.vocallabs_calls
      : null;
  if (!Array.isArray(rows)) return [];
  return rows
    .map((row) => {
      const record = row && typeof row === 'object' ? (row as Record<string, unknown>) : {};
      const createdAt = Date.parse(String(record.created_at || ''));
      const durationValue = record.duration;
      const duration =
        typeof durationValue === 'number' && Number.isFinite(durationValue)
          ? durationValue
          : typeof durationValue === 'string' && durationValue.trim() && Number.isFinite(Number(durationValue))
            ? Number(durationValue)
            : null;
      return {
        createdAt,
        status: String(record.call_status || record.status || '').trim(),
        duration,
      };
    })
    .filter((row) => Number.isFinite(row.createdAt) && row.status)
    .sort((left, right) => left.createdAt - right.createdAt);
}

async function fetchTimeline(phone: string): Promise<TimelineCall[]> {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 8) return [];
  const response = await withVocallabsAuth((token) =>
    fetch(ryloCallTimelineUrl(digits, 20, 0), {
      method: 'GET',
      headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(20_000),
    })
  );
  if (!response.ok) return [];
  return readTimeline(await response.json().catch(() => null));
}

/** The campaign call queue lists the provider call id for each contact. */
async function fetchQueueCall(campaignId: string, phone: string): Promise<QueueCall | null> {
  const digits = phone.replace(/\D/g, '');
  if (!campaignId.trim() || digits.length < 8) return null;
  const params = new URLSearchParams({
    campaign_id: campaignId.trim(),
    phone_number: digits,
    limit: '20',
    offset: '0',
  });
  const response = await withVocallabsAuth((token) =>
    fetch(`${RYLO_API_BASE_URL}/b2b/v1/getCallQueue?${params.toString()}`, {
      method: 'GET',
      headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(20_000),
    })
  );
  if (!response.ok) return null;
  const body = (await response.json().catch(() => null)) as { items?: unknown } | null;
  if (!Array.isArray(body?.items)) return null;
  const suffix = digits.slice(-10);
  // The provider does not promise an order, so the newest matching call is used.
  let latest: QueueCall | null = null;
  let latestAt = -1;
  for (const item of body.items) {
    if (!item || typeof item !== 'object') continue;
    const row = item as Record<string, unknown>;
    const callId = String(row.call_id || '').trim();
    const rowPhone = String(row.phone_number || '').replace(/\D/g, '');
    if (!callId) continue;
    if (rowPhone && !rowPhone.endsWith(suffix) && !suffix.endsWith(rowPhone)) continue;
    const at = Date.parse(String(row.updated_at || row.created_at || '')) || 0;
    if (at <= latestAt) continue;
    latestAt = at;
    latest = {
      callId,
      queueId: String(row.queue_id || '').trim(),
      status: String(row.status || '').trim(),
    };
  }
  return latest;
}

function messagesToTranscript(
  messages: Array<{ role?: string; content?: string }> | undefined
): string {
  if (!Array.isArray(messages) || messages.length === 0) return '';
  return messages
    .map((row) => {
      const role = String(row.role || 'unknown').trim() || 'unknown';
      const content = String(row.content || '').trim();
      return content ? `${role}: ${content}` : '';
    })
    .filter(Boolean)
    .join('\n');
}

/**
 * Delivery id used before the provider call id was known.
 * Existing rows with this id are updated in place once the call id is found.
 */
export function deliveryIdForCampaignContact(contactId: string): string {
  return `campaign-contact-${contactId}`;
}

const BATCH_SIZE = 100;

let running: Promise<void> | null = null;
/** Last contact read, so each run continues where the previous one stopped. */
let cursor: unknown = null;

export async function syncCompletedCampaignCalls(): Promise<void> {
  if (running) return running;
  running = syncOnce().finally(() => {
    running = null;
  });
  return running;
}

async function syncOnce(): Promise<void> {
  const since = new Date(Date.now() - LOOKBACK_MS);
  const contacts = await VocallabsCampaignContactModel.find({
    ...(cursor ? { _id: { $gt: cursor } } : {}),
    updatedAt: { $gte: since },
    callStatus: { $nin: ['', null] },
    // Imported calls made before the account was linked are never forwarded.
    historical: { $ne: true },
    $or: [
      { callStatus: { $in: ACTIVE_STATUSES } },
      { callId: { $in: ['', null] } },
      { callSummary: { $in: ['', null] } },
      { callRecordingUrl: { $in: ['', null] } },
    ],
  })
    .sort({ _id: 1 })
    .limit(BATCH_SIZE);
  cursor = contacts.length === BATCH_SIZE ? (contacts[contacts.length - 1]?._id ?? null) : null;

  const timelineByPhone = new Map<string, TimelineCall[]>();
  const accountByCampaign = new Map<string, string>();

  for (const contact of contacts) {
    // Each campaign is read with the account it was created in.
    const campaignKey = `${contact.organizationId}:${contact.campaignId}`;
    let accountId = accountByCampaign.get(campaignKey);
    if (accountId === undefined) {
      const campaign = await VocallabsCampaignModel.findOne({
        organizationId: contact.organizationId,
        campaignId: contact.campaignId,
      })
        .select('accountId')
        .lean();
      accountId = String(campaign?.accountId || '');
      accountByCampaign.set(campaignKey, accountId);
    }

    // Campaigns from before accounts were linked stay readable and are not called.
    if (!accountId) continue;

    try {
      const account = await getAccountForCampaign({ accountId });
      await runInAccount(account, () => syncContact(contact, accountId, timelineByPhone));
    } catch (error) {
      // One unreadable account must not stop the other contacts.
      console.info(
        '[campaign call sync] contact skipped',
        JSON.stringify({ error: error instanceof Error ? error.message : 'sync failed' })
      );
    }
  }
}

async function syncContact(
  contact: InstanceType<typeof VocallabsCampaignContactModel>,
  accountId: string,
  timelineByPhone: Map<string, TimelineCall[]>
): Promise<void> {
  const digits = String(contact.phone || '').replace(/\D/g, '');
  const timelineKey = `${accountId}:${digits}`;
  const contactId = contact._id.toHexString();
  const syntheticId = deliveryIdForCampaignContact(contactId);

  let queueCall: QueueCall | null = null;
  try {
    queueCall = await fetchQueueCall(contact.campaignId, contact.phone);
  } catch (error) {
    console.info(
      '[campaign call sync] call queue unavailable',
      JSON.stringify({ error: error instanceof Error ? error.message : 'lookup failed' })
    );
  }

  if (queueCall?.callId) {
    const reads = await logRyloCall(queueCall.callId);
    const link = readRyloCallLink(reads, {
      callId: queueCall.callId,
      queueId: queueCall.queueId,
      status: '',
      phone: contact.phone,
      campaignId: contact.campaignId,
    });
    if (link && isTerminal(link.status)) {
      await enrichFromCallId(contact, link, syntheticId, queueCall.queueId);
      return;
    }
  }

  // Imported numbers are matched by call id only, never by phone history.
  if (contact.source === 'account') return;
  if (!ACTIVE_STATUSES.includes(String(contact.callStatus || '').trim().toLowerCase())) return;

  if (!timelineByPhone.has(timelineKey)) {
    try {
      timelineByPhone.set(timelineKey, await fetchTimeline(contact.phone));
    } catch (error) {
      console.info(
        '[campaign call sync] timeline unavailable',
        JSON.stringify({ error: error instanceof Error ? error.message : 'lookup failed' })
      );
      timelineByPhone.set(timelineKey, []);
    }
  }

  const startedAt = new Date(contact.createdAt).getTime() - 30_000;
  const call = (timelineByPhone.get(timelineKey) || []).find(
    (row) => row.createdAt >= startedAt && isTerminal(row.status)
  );
  if (!call) return;

  const existing = await ClientWebhookDeliveryModel.exists({
    organizationId: contact.organizationId,
    callId: syntheticId,
  });

  if (!existing) {
    const campaign = await VocallabsCampaignModel.findOne({
      organizationId: contact.organizationId,
      campaignId: contact.campaignId,
    })
      .select('agentId')
      .lean();
    const endedAt =
      call.duration != null
        ? new Date(call.createdAt + call.duration * 1000).toISOString()
        : new Date(call.createdAt).toISOString();
    const source: HuntloCallSource = {
      callId: syntheticId,
      status: call.status,
      phone: String(contact.phone || ''),
      summary: String(contact.callSummary || ''),
      transcript: '',
      recordingUrl: String(contact.callRecordingUrl || ''),
      duration: call.duration,
      endedAt,
      agentId: String(campaign?.agentId || ''),
      answers: [],
    };

    await forwardCallResultToClient({
      callId: syntheticId,
      organizationId: contact.organizationId,
      agentId: source.agentId,
      source,
    });
  }

  contact.callStatus = call.status.slice(0, 40);
  if (call.duration != null) contact.callDurationSeconds = call.duration;
  await contact.save();
}

async function enrichFromCallId(
  contact: InstanceType<typeof VocallabsCampaignContactModel>,
  link: NonNullable<ReturnType<typeof readRyloCallLink>>,
  syntheticId: string,
  queueId: string
): Promise<void> {
  const campaign = await VocallabsCampaignModel.findOne({
    organizationId: contact.organizationId,
    campaignId: contact.campaignId,
  })
    .select('agentId')
    .lean();
  const agentId = String(campaign?.agentId || '');

  await setCampaignContactCallStatus({
    ...link,
    campaignId: contact.campaignId,
    organizationId: contact.organizationId,
    queueId: link.queueId || queueId,
    allowPhoneMatch: true,
  });

  const syntheticDelivery = await ClientWebhookDeliveryModel.findOne({
    organizationId: contact.organizationId,
    callId: syntheticId,
  })
    .sort({ deliveredAt: -1 })
    .lean();
  const previousPayload =
    syntheticDelivery?.payload && typeof syntheticDelivery.payload === 'object'
      ? (syntheticDelivery.payload as Record<string, unknown>)
      : null;
  const previousEndedAt =
    typeof previousPayload?.endedAt === 'string' ? previousPayload.endedAt : '';

  const source: HuntloCallSource = {
    callId: link.callId,
    status: link.status,
    phone: link.phone || String(contact.phone || ''),
    summary: link.summary,
    transcript: messagesToTranscript(link.messages),
    recordingUrl: link.recordingUrl,
    duration: link.durationSeconds,
    endedAt: previousEndedAt || (contact.updatedAt ? new Date(contact.updatedAt).toISOString() : new Date().toISOString()),
    agentId,
    answers: link.answers,
  };

  if (syntheticDelivery) {
    await updateClientWebhookDeliveryPayload({
      deliveryId: syntheticDelivery._id.toHexString(),
      organizationId: contact.organizationId,
      callId: link.callId,
      source,
      agentId,
    });
    return;
  }

  const realDelivery = await ClientWebhookDeliveryModel.findOne({
    organizationId: contact.organizationId,
    callId: link.callId,
  })
    .sort({ deliveredAt: -1 })
    .lean();
  const storedPayload =
    realDelivery?.payload && typeof realDelivery.payload === 'object'
      ? (realDelivery.payload as Record<string, unknown>)
      : null;
  const payloadMissingDetails =
    !storedPayload ||
    !String(storedPayload.summary || '').trim() ||
    !String(storedPayload.recordingUrl || '').trim();

  const addsDetails =
    (Boolean(link.summary) && !String(storedPayload?.summary || '').trim()) ||
    (Boolean(link.recordingUrl) && !String(storedPayload?.recordingUrl || '').trim());
  if (realDelivery && payloadMissingDetails && addsDetails) {
    await updateClientWebhookDeliveryPayload({
      deliveryId: realDelivery._id.toHexString(),
      organizationId: contact.organizationId,
      callId: link.callId,
      source,
      agentId,
    });
    return;
  }
  if (realDelivery) return;

  await forwardCallResultToClient({
    callId: link.callId,
    link,
    organizationId: contact.organizationId,
    agentId,
    sourceRecordingUrl: link.recordingUrl,
  });
}

let timer: NodeJS.Timeout | null = null;

export function startCampaignCallSync(): void {
  if (timer || process.env.VITEST) return;
  const run = () => {
    void syncVocallabsAccounts().catch((error) => {
      console.info(
        '[vocallabs account sync] failed',
        JSON.stringify({ error: error instanceof Error ? error.message : 'sync failed' })
      );
    });
    void syncCompletedCampaignCalls().catch((error) => {
      console.info(
        '[campaign call sync] failed',
        JSON.stringify({ error: error instanceof Error ? error.message : 'sync failed' })
      );
    });
  };
  timer = setInterval(run, SYNC_INTERVAL_MS);
  timer.unref();
  run();
}
