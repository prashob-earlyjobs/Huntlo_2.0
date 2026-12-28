/**
 * Mirrors a client account into Huntlo: campaigns and calls created in the
 * calling provider dashboard appear here, and new results reach the client's webhook.
 */
import { listRyloCampaignQueue, listRyloCampaigns, type RyloQueueRow } from '../../providers/rylo/rylo.campaigns.js';
import { logRyloCall, readRyloCallLink } from '../../providers/rylo/rylo.call-lookup.js';
import { setCampaignContactCallStatus } from './campaign-contacts.js';
import {
  applyAccountCallback,
  runInAccount,
  tryLinkAccount,
  type VocallabsAccount,
} from './vocallabs-account.service.js';
import { VocallabsAccountModel } from './vocallabs-account.model.js';
import { VocallabsCampaignContactModel } from './vocallabs-campaign-contact.model.js';
import { VocallabsCampaignModel } from './vocallabs-campaign.model.js';

const ACCOUNT_SYNC_INTERVAL_MS = 5 * 60_000;
const VIEW_REFRESH_MS = 30_000;
const RECENT_CAMPAIGN_MS = 48 * 60 * 60 * 1000;
const HISTORY_PER_RUN = 10;

const viewRefreshedAt = new Map<string, number>();

function recentlyRefreshed(key: string): boolean {
  if (Date.now() - (viewRefreshedAt.get(key) ?? 0) < VIEW_REFRESH_MS) return true;
  viewRefreshedAt.set(key, Date.now());
  return false;
}

function toDate(value: string | null | undefined): Date | null {
  const time = value ? Date.parse(value) : Number.NaN;
  return Number.isFinite(time) ? new Date(time) : null;
}

/** Adds campaigns that only exist in the client account and refreshes their names. */
export async function importAccountCampaigns(account: VocallabsAccount): Promise<string[]> {
  if (!account.organizationId || !account.ownerUserId) return [];
  const accountId = account._id.toHexString();
  const remote = await runInAccount(account, () => listRyloCampaigns());
  if (!remote.length) return [];

  const stored = await VocallabsCampaignModel.find({
    campaignId: { $in: remote.map((campaign) => campaign.id) },
  })
    .select('campaignId')
    .lean();
  const known = new Set(stored.map((row) => row.campaignId));

  for (const campaign of remote) {
    const fields = {
      name: campaign.name.slice(0, 120),
      agentId: campaign.agentId.slice(0, 80),
      active: campaign.active,
    };
    if (known.has(campaign.id)) {
      await VocallabsCampaignModel.updateOne(
        { campaignId: campaign.id, organizationId: account.organizationId, accountId },
        { $set: fields }
      );
      continue;
    }
    const createdAt = toDate(campaign.createdAt);
    try {
      await VocallabsCampaignModel.create({
        ...fields,
        organizationId: account.organizationId,
        userId: account.ownerUserId,
        campaignId: campaign.id,
        accountId,
        ...(createdAt ? { createdAt } : {}),
      });
    } catch (error) {
      // Another request imported it first.
      if ((error as { code?: number }).code !== 11000) throw error;
    }
  }

  return remote
    .filter((campaign) => {
      const createdAt = toDate(campaign.createdAt)?.getTime() ?? 0;
      return campaign.active || Date.now() - createdAt < RECENT_CAMPAIGN_MS;
    })
    .map((campaign) => campaign.id);
}

function normalizeQueuePhone(value: string): string {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length === 10) digits = `91${digits}`;
  return digits.length >= 8 && digits.length <= 19 ? `+${digits}` : '';
}

function queueStatusLabel(status: string): string {
  const value = status.trim().toLowerCase();
  if (!value || ['added', 'pending', 'rescheduled', 'paused', 'dnd hold'].includes(value)) {
    return 'queued';
  }
  return value === 'done' ? 'completed' : value.slice(0, 40);
}

function importedCallFields(row: RyloQueueRow, linkedAt: Date) {
  const happenedAt = toDate(row.updatedAt) ?? toDate(row.createdAt);
  const historical = !happenedAt || happenedAt < linkedAt;
  // A new call starts as initiated so the call sync reads its result and forwards it.
  const callStatus = !historical && row.callId ? 'call initiated' : queueStatusLabel(row.status);
  return {
    callId: row.callId.slice(0, 80),
    queueId: row.queueId.slice(0, 80),
    callStatus,
    historical,
  };
}

/** Brings the numbers and call ids of one campaign into its Huntlo contact list. */
export async function importCampaignCalls(
  account: VocallabsAccount,
  campaignId: string
): Promise<void> {
  if (!account.organizationId) return;
  const rows = await runInAccount(account, () => listRyloCampaignQueue(campaignId));
  const happenedAt = (row: RyloQueueRow) =>
    (toDate(row.updatedAt) ?? toDate(row.createdAt))?.getTime() ?? 0;
  rows.sort((left, right) => happenedAt(right) - happenedAt(left));
  const latestByPhone = new Map<string, RyloQueueRow>();
  for (const row of rows) {
    const phone = normalizeQueuePhone(row.phone);
    if (phone && !latestByPhone.has(phone)) latestByPhone.set(phone, row);
  }

  const organizationId = account.organizationId;
  const linkedAt = account.linkedAt ?? account.createdAt;
  const existing = await VocallabsCampaignContactModel.find({ organizationId, campaignId })
    .select('phone source callId')
    .lean();
  const byPhone = new Map(existing.map((contact) => [contact.phone, contact]));

  for (const [phone, row] of latestByPhone) {
    const contact = byPhone.get(phone);
    if (!contact) {
      await VocallabsCampaignContactModel.updateOne(
        { organizationId, campaignId, phone },
        {
          $setOnInsert: {
            organizationId,
            campaignId,
            phone,
            source: 'account',
            ...importedCallFields(row, linkedAt),
          },
        },
        { upsert: true }
      );
      continue;
    }
    // Contacts added in Huntlo are tracked by the call sync itself.
    if (contact.source !== 'account' || !row.callId || row.callId === contact.callId) continue;
    await VocallabsCampaignContactModel.updateOne(
      { _id: contact._id },
      {
        $set: {
          ...importedCallFields(row, linkedAt),
          callSummary: '',
          callRecordingUrl: '',
          callDurationSeconds: null,
          callAnswers: [],
          callMessages: [],
          enrichedAt: null,
        },
      }
    );
  }

  await VocallabsCampaignModel.updateOne(
    { organizationId, campaignId },
    { $set: { contactsImportedAt: new Date() } }
  );
}

/** Fills summaries for calls made before linking. Nothing is sent to the webhook. */
async function enrichHistory(account: VocallabsAccount, campaignIds: string[]): Promise<void> {
  const contacts = await VocallabsCampaignContactModel.find({
    organizationId: account.organizationId,
    campaignId: { $in: campaignIds },
    source: 'account',
    historical: true,
    enrichedAt: null,
    callId: { $nin: ['', null] },
  })
    .sort({ _id: -1 })
    .limit(HISTORY_PER_RUN)
    .lean();

  for (const contact of contacts) {
    await runInAccount(account, async () => {
      const callId = String(contact.callId);
      const link = readRyloCallLink(await logRyloCall(callId), {
        callId,
        queueId: String(contact.queueId || ''),
        status: String(contact.callStatus || ''),
        phone: contact.phone,
        campaignId: contact.campaignId,
      });
      if (!link) return;
      await setCampaignContactCallStatus({
        ...link,
        // Keep the stored id so this update cannot move to another contact.
        callId,
        campaignId: contact.campaignId,
        organizationId: contact.organizationId,
        allowPhoneMatch: false,
      });
    });
    await VocallabsCampaignContactModel.updateOne(
      { _id: contact._id },
      { $set: { enrichedAt: new Date() } }
    );
  }
}

async function syncAccount(account: VocallabsAccount): Promise<void> {
  const accountId = account._id.toHexString();
  const recent = new Set(await importAccountCampaigns(account));
  const campaigns = await VocallabsCampaignModel.find({
    organizationId: account.organizationId,
    accountId,
  })
    .select('campaignId contactsImportedAt')
    .lean();

  const failures: string[] = [];
  for (const campaign of campaigns) {
    if (campaign.contactsImportedAt && !recent.has(campaign.campaignId)) continue;
    try {
      await importCampaignCalls(account, campaign.campaignId);
    } catch (error) {
      failures.push(error instanceof Error ? error.message : 'Could not read a campaign');
    }
  }

  await enrichHistory(
    account,
    campaigns.map((campaign) => campaign.campaignId)
  );

  if (account.callbackUrl) {
    const applied = await applyAccountCallback(account, account.callbackUrl, { onlyNew: true });
    if (applied.failed.length) {
      failures.push(`Callback not set on: ${applied.failed.join(', ')}`);
    }
  }

  await VocallabsAccountModel.updateOne(
    { _id: account._id },
    { $set: { lastSyncError: failures.join('; ').slice(0, 500) } }
  );
}

let running: Promise<void> | null = null;

/** Syncs every client account that is due. Safe to call often. */
export async function syncVocallabsAccounts(): Promise<void> {
  if (running) return running;
  running = (async () => {
    const dueBefore = new Date(Date.now() - ACCOUNT_SYNC_INTERVAL_MS);
    const accounts = await VocallabsAccountModel.find({
      $or: [{ lastSyncedAt: null }, { lastSyncedAt: { $lt: dueBefore } }],
    });
    for (const row of accounts) {
      // Claim the account so another server instance does not sync it too.
      const claimed = await VocallabsAccountModel.updateOne(
        { _id: row._id, lastSyncedAt: row.lastSyncedAt },
        { $set: { lastSyncedAt: new Date() } }
      );
      if (!claimed.modifiedCount) continue;
      try {
        const account = await tryLinkAccount(row);
        if (account.organizationId) await syncAccount(account);
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Sync failed';
        console.info('[vocallabs account sync] failed', JSON.stringify({ error: message }));
        await VocallabsAccountModel.updateOne(
          { _id: row._id },
          { $set: { lastSyncError: message.slice(0, 500) } }
        );
      }
    }
  })().finally(() => {
    running = null;
  });
  return running;
}

/** Refresh when a client opens their campaign list. Errors keep the stored list. */
export async function refreshAccountCampaignsForView(account: VocallabsAccount): Promise<void> {
  if (recentlyRefreshed(`campaigns:${account._id.toHexString()}`)) return;
  await importAccountCampaigns(account).catch((error) => {
    console.info(
      '[vocallabs account sync] campaign refresh failed',
      JSON.stringify({ error: error instanceof Error ? error.message : 'refresh failed' })
    );
  });
}

/** Refresh when a client opens one campaign's contacts. */
export async function refreshCampaignCallsForView(
  account: VocallabsAccount,
  campaignId: string
): Promise<void> {
  if (recentlyRefreshed(`calls:${campaignId}`)) return;
  await importCampaignCalls(account, campaignId).catch((error) => {
    console.info(
      '[vocallabs account sync] contact refresh failed',
      JSON.stringify({ error: error instanceof Error ? error.message : 'refresh failed' })
    );
  });
}
