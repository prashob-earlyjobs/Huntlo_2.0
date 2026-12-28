import { Router, type Request, type Response } from 'express';

import { webhookBodyMiddleware } from '../../middleware/raw-body.js';
import { emitAiCallUpdated } from '../../realtime/events.js';
import { setCampaignContactCallStatus } from './campaign-contacts.js';
import { setLiveRowCallStatus } from './live-rows.service.js';
import {
  forwardCallResultToClient,
  recordSkippedDelivery,
} from './client-api-forward.service.js';
import {
  getAccountByWebhookKey,
  getAccountForAgent,
  getAccountForCampaign,
  runInAccount,
  tryLinkAccount,
  type VocallabsAccount,
} from './vocallabs-account.service.js';
import { getStoredVocallabsCampaignByProviderId } from './vocallabs-campaigns.service.js';
import {
  findAgentTestCall,
  findAgentTestCallByCallId,
  organizationForAgent,
  updateAgentTestCallResult,
} from './agent-test-call.service.js';
import {
  buildCallSourceFromStored,
  findOrganizationIdForCall,
} from './client-api.service.js';
import { VocallabsCampaignContactModel } from './vocallabs-campaign-contact.model.js';
import { VocallabsLiveRowModel } from './vocallabs-live-row.model.js';
import { logRyloCall, readRyloCallLink } from '../../providers/rylo/rylo.call-lookup.js';
import { AppError } from '../../shared/errors/app-error.js';
import { asyncHandler } from '../../shared/http/async-handler.js';

/**
 * Calling provider callbacks.
 * Post-call results are expected at POST /api/v1/webhooks/vocallabs-post.
 *   POST /api/v1/webhooks/vocallabs
 *   POST /api/v1/webhooks/vocallabs-pre
 *   POST /api/v1/webhooks/vocallabs-post
 * The same handlers also accept GET so a callback that puts the call id in the query string is read.
 */
function bodyForLog(req: Request): unknown {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body;
  }
  const raw = Buffer.isBuffer(req.body) && req.body.length > 0 ? req.body : req.rawBody;
  if (!raw || raw.length === 0) return null;
  const text = raw.toString('utf8');
  try {
    return JSON.parse(text) as unknown;
  } catch {
    const contentType = String(req.headers['content-type'] || '');
    if (contentType.includes('application/x-www-form-urlencoded') || /^[^=&\s]+=/.test(text.trim())) {
      return Object.fromEntries(new URLSearchParams(text));
    }
    return text;
  }
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function readField(body: unknown, keys: string | string[]): string {
  const names = Array.isArray(keys) ? keys : [keys];
  const visit = (value: unknown, key: string, depth: number): string => {
    if (!value || depth > 4) return '';
    if (typeof value !== 'object') return '';
    if (Array.isArray(value)) {
      for (const item of value) {
        const nested = visit(item, key, depth + 1);
        if (nested) return nested;
      }
      return '';
    }
    const record = asRecord(value);
    const field = record[key];
    if (typeof field === 'string' && field.trim()) return field.trim();
    if (typeof field === 'number' && Number.isFinite(field)) return String(field);
    for (const child of Object.values(record)) {
      if (child && typeof child === 'object') {
        const nested = visit(child, key, depth + 1);
        if (nested) return nested;
      }
    }
    return '';
  };
  // Search the whole payload for each key in priority order, so a nested
  // call_id is preferred over an unrelated top-level id.
  for (const key of names) {
    const found = visit(body, key, 0);
    if (found) return found;
  }
  return '';
}

function readCallbackCallId(body: unknown): string {
  return readField(body, ['call_id', 'callId']) || readField(body, 'id');
}

function queryRecord(req: Request): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(req.query ?? {})) {
    if (typeof value === 'string' && value.trim()) out[key] = value.trim();
    else if (Array.isArray(value) && typeof value[0] === 'string') out[key] = value[0].trim();
  }
  return out;
}

function callbackPayload(req: Request): unknown {
  const body = bodyForLog(req);
  const query = queryRecord(req);
  if (body && typeof body === 'object' && !Array.isArray(body)) {
    return { ...query, ...(body as Record<string, unknown>) };
  }
  if (typeof body === 'string' && body.trim() && !Object.keys(query).length) return body;
  return { ...query, ...(typeof body === 'string' && body.trim() ? { body } : {}) };
}

/**
 * The client account a callback without an account key belongs to, worked out
 * from what Huntlo already stored for the call. Null means no calling account.
 */
async function accountForStoredCall(body: unknown, callId: string): Promise<VocallabsAccount | null> {
  const [contact, liveRow, testCall] = await Promise.all([
    VocallabsCampaignContactModel.findOne({ callId }).select('organizationId campaignId').lean(),
    VocallabsLiveRowModel.findOne({ callId }).select('organizationId agentId').lean(),
    findAgentTestCallByCallId('', callId),
  ]);
  const campaignId =
    readField(body, ['campaign_id', 'campaignId']) || String(contact?.campaignId || '');
  if (campaignId) {
    const campaign = await getStoredVocallabsCampaignByProviderId(campaignId);
    if (campaign) return getAccountForCampaign(campaign);
  }
  const owner = liveRow ?? testCall;
  if (!owner) return null;
  return getAccountForAgent(String(owner.organizationId || ''), String(owner.agentId || ''));
}

/** Reads the call with the account that placed it, then forwards the result. */
async function dispatchPostCall(req: Request, keyedAccount: VocallabsAccount | null): Promise<void> {
  const body = callbackPayload(req);
  const callId = readCallbackCallId(body);
  if (!callId) {
    await recordSkippedDelivery({
      organizationId: keyedAccount?.organizationId,
      reason: 'Missing call id',
    });
    return;
  }

  if (!keyedAccount) {
    const account = await accountForStoredCall(body, callId);
    if (!account) {
      await recordSkippedDelivery({
        callId,
        reason: 'No calling account for this callback',
      });
      return;
    }
    await runInAccount(account, () => handlePostCall(req, account.organizationId || ''));
    return;
  }

  const account = await tryLinkAccount(keyedAccount);
  if (!account.organizationId) {
    await recordSkippedDelivery({
      callId,
      reason: 'Calling account is not linked to an organisation yet',
    });
    return;
  }
  await runInAccount(account, () => handlePostCall(req, account.organizationId));
}

/** `accountOrganizationId` is set when the callback URL identifies the client account. */
async function handlePostCall(req: Request, accountOrganizationId: string): Promise<void> {
  const body = callbackPayload(req);
  const callId = readCallbackCallId(body);
  const onlyOwn = accountOrganizationId ? { organizationId: accountOrganizationId } : {};

  const reads = await logRyloCall(callId);
  const link = readRyloCallLink(reads, {
    callId,
    queueId: readField(body, ['queue_id', 'queueId', 'call_queue_id']),
    status: readField(body, ['status', 'call_status', 'callStatus']),
    phone: readField(body, ['phone_to', 'phone', 'phone_number', 'phoneNumber']),
    campaignId: readField(body, ['campaign_id', 'campaignId']),
  });

  const resolvedCallId = link?.callId || callId;
  const phone =
    link?.phone || readField(body, ['phone_to', 'phone', 'phone_number', 'phoneNumber']);
  const campaignId =
    link?.campaignId || readField(body, ['campaign_id', 'campaignId']);

  const [contactByCallId, liveByCallId] = await Promise.all([
    VocallabsCampaignContactModel.findOne({ callId: resolvedCallId, ...onlyOwn })
      .select('organizationId campaignId historical')
      .lean(),
    VocallabsLiveRowModel.findOne({ callId: resolvedCallId, ...onlyOwn })
      .select('organizationId')
      .lean(),
  ]);
  const testByCallId = await findAgentTestCallByCallId(accountOrganizationId, resolvedCallId);
  let testCall = testByCallId
    ? {
        id: testByCallId._id.toHexString(),
        organizationId: String(testByCallId.organizationId || ''),
        agentId: String(testByCallId.agentId || ''),
        callId: String(testByCallId.callId || ''),
      }
    : await findAgentTestCall({ callId: resolvedCallId, phone });
  // A phone match must not reach into another organisation.
  if (accountOrganizationId && testCall && testCall.organizationId !== accountOrganizationId) {
    testCall = null;
  }

  let organizationId = accountOrganizationId;
  let agentId = readField(reads.details, ['agent_id', 'agentId']) || readField(body, ['agent_id', 'agentId']);
  if (campaignId) {
    const stored = await getStoredVocallabsCampaignByProviderId(campaignId);
    if (stored && (!accountOrganizationId || stored.organizationId === accountOrganizationId)) {
      organizationId = stored.organizationId;
      agentId = stored.agentId || agentId;
    }
  }
  if (!organizationId && contactByCallId) organizationId = String(contactByCallId.organizationId || '');
  if (!organizationId && liveByCallId) organizationId = String(liveByCallId.organizationId || '');
  if (!organizationId && testByCallId) organizationId = String(testByCallId.organizationId || '');

  // A call identified by its call id on one kind of record is not matched by
  // phone on another kind, so a test call cannot overwrite a campaign contact
  // or live-sheet row that happens to share the phone number.
  const exactElsewhere = Boolean(contactByCallId || liveByCallId || testByCallId);
  const allowCampaignPhone = !liveByCallId && !testByCallId;
  const allowLivePhone = !contactByCallId && !testByCallId && !campaignId;

  let updated: Awaited<ReturnType<typeof setCampaignContactCallStatus>> = null;
  if (link && (contactByCallId || allowCampaignPhone)) {
    updated = await setCampaignContactCallStatus({
      ...link,
      organizationId: organizationId || undefined,
      allowPhoneMatch: allowCampaignPhone && !exactElsewhere ? true : Boolean(campaignId) && allowCampaignPhone,
    });
  }
  if (updated) {
    organizationId = updated.organizationId || organizationId;
    if (!agentId && updated.campaignId) {
      const stored = await getStoredVocallabsCampaignByProviderId(updated.campaignId);
      if (stored) agentId = stored.agentId;
    }
    emitAiCallUpdated(updated);
  } else if (link) {
    console.info(
      '[vocallabs webhook post] campaign contact not matched',
      JSON.stringify({
        callId: resolvedCallId,
        campaignId,
        organizationId: organizationId || null,
      })
    );
  }

  let liveUpdated: Awaited<ReturnType<typeof setLiveRowCallStatus>> = null;
  if (link && (liveByCallId || allowLivePhone)) {
    liveUpdated = await setLiveRowCallStatus({
      ...link,
      organizationId: organizationId || undefined,
      allowPhoneMatch: allowLivePhone && (!exactElsewhere || !contactByCallId),
    });
  }
  if (liveUpdated) {
    organizationId = liveUpdated.organizationId || organizationId;
    emitAiCallUpdated({
      organizationId: liveUpdated.organizationId,
      campaignId: liveUpdated.sheetId,
      contactId: liveUpdated.rowId,
      callStatus: liveUpdated.callStatus,
    });
  }

  // Calls made before the account was linked stay inside Huntlo.
  if (contactByCallId?.historical) return;

  const testCallIsExact = Boolean(testByCallId);
  const matchedOtherRecord = Boolean(updated || liveUpdated);
  if (testCall && link && (testCallIsExact || (!matchedOtherRecord && !contactByCallId && !liveByCallId))) {
    organizationId = organizationId || testCall.organizationId;
    agentId = agentId || testCall.agentId;
    await updateAgentTestCallResult({
      id: testCall.id,
      callId: resolvedCallId,
      status: link.status,
      summary: link.summary,
      durationSeconds: link.durationSeconds,
      recordingUrl: link.recordingUrl,
      answers: link.answers,
      messages: link.messages,
    });
  } else if (testCallIsExact && testCall) {
    organizationId = organizationId || testCall.organizationId;
    agentId = agentId || testCall.agentId;
  }

  if (!organizationId && agentId) {
    organizationId = await organizationForAgent(agentId);
  }
  if (!organizationId) {
    organizationId = (await findOrganizationIdForCall(resolvedCallId)) || '';
  }

  const stored = organizationId ? await buildCallSourceFromStored(organizationId, resolvedCallId) : null;
  if (!link && !stored) {
    await recordSkippedDelivery({
      organizationId,
      callId: resolvedCallId,
      reason: 'Unreadable call',
    });
    return;
  }

  await forwardCallResultToClient({
    callId: resolvedCallId,
    link,
    organizationId: organizationId || null,
    agentId,
    sourceRecordingUrl: link?.recordingUrl || stored?.recordingUrl || '',
  });
}

function vocallabsLogRouter(label: string, options?: { loadCall?: boolean }): Router {
  const router = Router();
  router.use(...webhookBodyMiddleware);
  const handler = asyncHandler(async (req: Request, res: Response) => {
    // Account callbacks include /:accountKey. The bare path is matched from stored calls.
    const accountKey = String(req.params.accountKey || '').trim();
    const account = accountKey ? await getAccountByWebhookKey(accountKey) : null;
    if (accountKey && !account) throw AppError.notFound('Unknown callback address');
    const body = callbackPayload(req);
    console.info(`[vocallabs webhook ${label}]`, JSON.stringify(body, null, 2));
    if (options?.loadCall) {
      // Acknowledge the provider immediately. Call lookup and webhook delivery
      // retries continue afterwards so a slow client endpoint does not make
      // the provider time out and send the callback again.
      void dispatchPostCall(req, account).catch(async (error) => {
        console.info(
          '[client webhook forward] error',
          JSON.stringify({
            error: error instanceof Error ? error.message : 'forward failed',
          })
        );
        await recordSkippedDelivery({
          organizationId: account?.organizationId,
          callId: readCallbackCallId(body),
          reason: `Unreadable call: ${error instanceof Error ? error.message : 'processing failed'}`,
        }).catch(() => undefined);
      });
    }
    res.status(200).json({ received: true });
  });
  router.post('/', handler);
  router.get('/', handler);
  if (options?.loadCall) {
    router.post('/:accountKey', handler);
    router.get('/:accountKey', handler);
  }
  return router;
}

// The generic callback path processes post-call results too, in case the provider
// is still pointed there instead of /api/v1/webhooks/vocallabs-post.
export const vocallabsWebhookRouter = vocallabsLogRouter('vocallabs', { loadCall: true });
export const vocallabsPreWebhookRouter = vocallabsLogRouter('pre');
export const vocallabsPostWebhookRouter = vocallabsLogRouter('post', { loadCall: true });
