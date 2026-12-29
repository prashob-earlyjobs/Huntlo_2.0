import type { Types } from 'mongoose';

import { generateOpaqueToken, hashToken } from '../../shared/auth/crypto.js';
import { AppError } from '../../shared/errors/app-error.js';
import { OrganizationModel } from '../organizations/organization.model.js';
import { findAgentTestCallByCallId } from './agent-test-call.service.js';
import { ClientApiKeyModel } from './client-api-key.model.js';
import { ClientWebhookDeliveryModel } from './client-webhook-delivery.model.js';
import { ClientWebhookModel } from './client-webhook.model.js';
import { assertPublicWebhookUrl } from './client-webhook-url.js';
import { AgentTestCallModel } from './agent-test-call.model.js';
import { VocallabsCampaignContactModel } from './vocallabs-campaign-contact.model.js';
import { VocallabsCampaignModel } from './vocallabs-campaign.model.js';
import { VocallabsLiveRowModel } from './vocallabs-live-row.model.js';
import {
  buildClientPayloadExample,
  transformManyToHuntloPayloads,
  transformToHuntloPayload,
  type HuntloCallSource,
} from './client-api-transform.service.js';
import { ClientApiTransformModel } from './client-api-transform.model.js';
import {
  getAccountForCampaign,
  getAccountForOrganization,
  listAccountAgents,
} from './vocallabs-account.service.js';
import {
  refreshAccountCampaignsForView,
  refreshCampaignCallsForView,
} from './vocallabs-account-sync.service.js';

const KEY_PREFIX = 'hlk_';

function maskKey(prefix: string, lastFour: string): string {
  return `${prefix}…${lastFour}`;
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

export function toPublicApiKey(doc: {
  _id: Types.ObjectId;
  organizationId: string;
  keyPrefix: string;
  lastFour: string;
  label?: string | null;
  revokedAt?: Date | null;
  lastUsedAt?: Date | null;
  createdAt?: Date;
}) {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId,
    maskedKey: maskKey(doc.keyPrefix, doc.lastFour),
    label: doc.label || 'Default',
    revokedAt: doc.revokedAt ? doc.revokedAt.toISOString() : null,
    lastUsedAt: doc.lastUsedAt ? doc.lastUsedAt.toISOString() : null,
    createdAt: doc.createdAt ? doc.createdAt.toISOString() : null,
    active: !doc.revokedAt,
  };
}

export function toPublicWebhook(doc: {
  _id: Types.ObjectId;
  organizationId: string;
  url: string;
  enabled?: boolean | null;
  signingSecret?: string | null;
  lastDeliveryStatus?: string | null;
  lastDeliveryAt?: Date | null;
  lastDeliveryHttpStatus?: number | null;
  lastDeliveryError?: string | null;
  updatedAt?: Date;
}) {
  return {
    id: doc._id.toHexString(),
    organizationId: doc.organizationId,
    url: doc.url,
    enabled: doc.enabled !== false,
    signingSecret: doc.signingSecret || '',
    lastDeliveryStatus: doc.lastDeliveryStatus || '',
    lastDeliveryAt: doc.lastDeliveryAt ? doc.lastDeliveryAt.toISOString() : null,
    lastDeliveryHttpStatus: doc.lastDeliveryHttpStatus ?? null,
    lastDeliveryError: doc.lastDeliveryError || '',
    updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : null,
  };
}

export async function getClientDeveloperConfig(organizationId: string) {
  const [key, webhook, lastDelivery, payloadExample, agentOverrides] = await Promise.all([
    ClientApiKeyModel.findOne({ organizationId, revokedAt: null }).lean(),
    ClientWebhookModel.findOne({ organizationId }).lean(),
    ClientWebhookDeliveryModel.findOne({ organizationId })
      .sort({ deliveredAt: -1 })
      .lean(),
    buildClientPayloadExample({ organizationId }),
    ClientApiTransformModel.find({
      organizationId,
      agentId: { $nin: ['', null] },
    })
      .select('agentId')
      .lean(),
  ]);

  const agentNames = new Map<string, string>();
  const account = await getAccountForOrganization(organizationId);
  const accountAgents = account ? await listAccountAgents(account).catch(() => null) : [];
  for (const agent of accountAgents || []) {
    agentNames.set(agent.id, agent.name);
  }
  const agentPayloads = await Promise.all(
    agentOverrides
      .map((doc) => String(doc.agentId || '').trim())
      .filter((agentId) => agentId && (accountAgents === null || agentNames.has(agentId)))
      .sort()
      .map(async (agentId) => ({
        agentId,
        agentName: agentNames.get(agentId) || agentId,
        payload: await buildClientPayloadExample({ organizationId, agentId }),
      }))
  );

  return {
    payloadExample,
    agentPayloads,
    apiKey: key ? toPublicApiKey(key) : null,
    webhook: webhook ? toPublicWebhook(webhook) : null,
    lastDelivery: lastDelivery
      ? {
          id: lastDelivery._id.toHexString(),
          callId: lastDelivery.callId,
          status: lastDelivery.status,
          httpStatus: lastDelivery.httpStatus,
          error: lastDelivery.error || '',
          deliveredAt: lastDelivery.deliveredAt
            ? lastDelivery.deliveredAt.toISOString()
            : null,
        }
      : null,
  };
}

export async function createClientApiKey(
  organizationId: string,
  createdBy?: Types.ObjectId | string | null
) {
  const raw = `${KEY_PREFIX}${generateOpaqueToken(24)}`;
  const keyHash = hashToken(raw);
  const keyPrefix = raw.slice(0, 7);
  const lastFour = raw.slice(-4);

  await ClientApiKeyModel.updateMany(
    { organizationId, revokedAt: null },
    { $set: { revokedAt: new Date() } }
  );

  const doc = await ClientApiKeyModel.create({
    organizationId,
    keyHash,
    keyPrefix,
    lastFour,
    createdBy: createdBy || null,
  });

  return {
    ...toPublicApiKey(doc),
    secret: raw,
  };
}

export async function revokeClientApiKey(organizationId: string) {
  const doc = await ClientApiKeyModel.findOneAndUpdate(
    { organizationId, revokedAt: null },
    { $set: { revokedAt: new Date() } },
    { new: true }
  ).lean();
  if (!doc) throw AppError.notFound('No active API key to revoke');
  return toPublicApiKey(doc);
}

export async function upsertClientWebhook(
  organizationId: string,
  url: string,
  updatedBy?: Types.ObjectId | string | null,
  enabled?: boolean
) {
  const trimmed = url.trim();
  if (!trimmed) {
    throw AppError.validation('Webhook URL is required', [
      { path: 'url', message: 'Webhook URL is required' },
    ]);
  }
  await assertPublicWebhookUrl(trimmed);

  const existing = await ClientWebhookModel.findOne({ organizationId }).lean();
  const nextEnabled =
    enabled !== undefined ? enabled : existing ? existing.enabled !== false : true;
  const signingSecret = existing?.signingSecret || `whsec_${generateOpaqueToken(24)}`;

  const doc = await ClientWebhookModel.findOneAndUpdate(
    { organizationId },
    {
      $set: {
        url: trimmed,
        enabled: nextEnabled,
        signingSecret,
        updatedBy: updatedBy || null,
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  ).lean();

  if (!doc) throw AppError.internal('Could not save webhook');
  return toPublicWebhook(doc);
}

export async function setClientWebhookEnabled(
  organizationId: string,
  enabled: boolean,
  updatedBy?: Types.ObjectId | string | null
) {
  const doc = await ClientWebhookModel.findOne({ organizationId }).lean();
  if (!doc) throw AppError.notFound('Webhook not configured for this organisation');
  if (enabled && !doc.url?.trim()) {
    throw AppError.validation('Webhook URL is required before enabling', [
      { path: 'url', message: 'Webhook URL is required' },
    ]);
  }
  const updated = await ClientWebhookModel.findOneAndUpdate(
    { organizationId },
    { $set: { enabled, updatedBy: updatedBy || null } },
    { new: true }
  ).lean();
  if (!updated) throw AppError.notFound('Webhook not found');
  return toPublicWebhook(updated);
}

export async function resolveApiKeyOrganization(rawKey: string): Promise<{
  organizationId: string;
  keyId: string;
} | null> {
  const trimmed = rawKey.trim();
  if (!trimmed.startsWith(KEY_PREFIX)) return null;
  const keyHash = hashToken(trimmed);
  const doc = await ClientApiKeyModel.findOne({ keyHash, revokedAt: null }).lean();
  if (!doc) return null;
  await ClientApiKeyModel.updateOne(
    { _id: doc._id },
    { $set: { lastUsedAt: new Date() } }
  );
  return {
    organizationId: doc.organizationId,
    keyId: doc._id.toHexString(),
  };
}

async function orgNameMap(organizationIds: string[]): Promise<Map<string, string>> {
  const ids = [...new Set(organizationIds.filter(Boolean))];
  if (ids.length === 0) return new Map();
  const orgs = await OrganizationModel.find({
    _id: { $in: ids.filter((id) => /^[a-f0-9]{24}$/i.test(id)) },
  })
    .select('name')
    .lean();
  const map = new Map<string, string>();
  for (const org of orgs) {
    map.set(String(org._id), String(org.name || ''));
  }
  return map;
}

export async function listAllClientApiKeys(params?: { limit?: number; offset?: number }) {
  const limit = Math.min(Math.max(params?.limit ?? 50, 1), 200);
  const offset = Math.max(params?.offset ?? 0, 0);
  const [items, total] = await Promise.all([
    ClientApiKeyModel.find({}).sort({ createdAt: -1 }).skip(offset).limit(limit).lean(),
    ClientApiKeyModel.countDocuments({}),
  ]);
  const names = await orgNameMap(items.map((row) => row.organizationId));
  return {
    items: items.map((row) => ({
      ...toPublicApiKey(row),
      organisation: names.get(row.organizationId) || '',
    })),
    total,
    limit,
    offset,
  };
}

export async function adminRevokeClientApiKey(keyId: string) {
  const doc = await ClientApiKeyModel.findByIdAndUpdate(
    keyId,
    { $set: { revokedAt: new Date() } },
    { new: true }
  ).lean();
  if (!doc) throw AppError.notFound('API key not found');
  return toPublicApiKey(doc);
}

export async function listAllClientWebhooks(params?: { limit?: number; offset?: number }) {
  const limit = Math.min(Math.max(params?.limit ?? 50, 1), 200);
  const offset = Math.max(params?.offset ?? 0, 0);
  const [items, total] = await Promise.all([
    ClientWebhookModel.find({}).sort({ updatedAt: -1 }).skip(offset).limit(limit).lean(),
    ClientWebhookModel.countDocuments({}),
  ]);
  const names = await orgNameMap(items.map((row) => row.organizationId));
  return {
    items: items.map((row) => ({
      ...toPublicWebhook(row),
      organisation: names.get(row.organizationId) || '',
    })),
    total,
    limit,
    offset,
  };
}

export async function adminUpdateClientWebhook(
  organizationId: string,
  input: { url?: string; enabled?: boolean },
  updatedBy?: Types.ObjectId | string | null
) {
  if (input.url !== undefined) {
    return upsertClientWebhook(organizationId, input.url, updatedBy, input.enabled);
  }
  if (input.enabled !== undefined) {
    return setClientWebhookEnabled(organizationId, input.enabled, updatedBy);
  }
  throw AppError.validation('Provide url and/or enabled');
}

export async function listClientWebhookDeliveries(params?: {
  organizationId?: string;
  limit?: number;
  offset?: number;
}) {
  const limit = Math.min(Math.max(params?.limit ?? 50, 1), 200);
  const offset = Math.max(params?.offset ?? 0, 0);
  const filter = params?.organizationId
    ? { organizationId: params.organizationId }
    : {};
  const [items, total] = await Promise.all([
    ClientWebhookDeliveryModel.find(filter)
      .sort({ deliveredAt: -1 })
      .skip(offset)
      .limit(limit)
      .lean(),
    ClientWebhookDeliveryModel.countDocuments(filter),
  ]);
  const names = await orgNameMap(items.map((row) => row.organizationId));
  return {
    items: items.map((row) => ({
      id: row._id.toHexString(),
      organizationId: row.organizationId,
      organisation: names.get(row.organizationId) || '',
      callId: row.callId,
      webhookUrl: row.webhookUrl,
      status: row.status,
      httpStatus: row.httpStatus,
      error: row.error || '',
      attemptCount: row.attemptCount,
      payload: row.payload ?? null,
      deliveredAt: row.deliveredAt ? row.deliveredAt.toISOString() : null,
    })),
    total,
    limit,
    offset,
  };
}

function contactToSource(row: {
  callId?: string | null;
  callStatus?: string | null;
  phone?: string | null;
  callSummary?: string | null;
  callRecordingUrl?: string | null;
  callDurationSeconds?: number | null;
  callMessages?: Array<{ role?: string; content?: string }>;
  callAnswers?: Array<{ key?: string; value?: string }>;
  agentId?: string | null;
  updatedAt?: Date;
}): HuntloCallSource {
  return {
    callId: String(row.callId || ''),
    status: String(row.callStatus || ''),
    phone: String(row.phone || ''),
    summary: String(row.callSummary || ''),
    transcript: messagesToTranscript(row.callMessages),
    recordingUrl: String(row.callRecordingUrl || ''),
    duration: row.callDurationSeconds ?? null,
    endedAt: row.updatedAt ? row.updatedAt.toISOString() : null,
    agentId: String(row.agentId || ''),
    answers: (row.callAnswers || [])
      .map((a) => ({ key: String(a.key || ''), value: String(a.value || '') }))
      .filter((a) => a.key),
  };
}

export async function getHuntloCallResultForOrg(
  organizationId: string,
  callId: string
): Promise<Record<string, unknown>> {
  const id = callId.trim();
  if (!id) throw AppError.badRequest('callId is required');

  const [contact, liveRow, testCall] = await Promise.all([
    VocallabsCampaignContactModel.findOne({ organizationId, callId: id }).lean(),
    VocallabsLiveRowModel.findOne({ organizationId, callId: id }).lean(),
    findAgentTestCallByCallId(organizationId, id),
  ]);

  const row = liveRow || contact || testCall;
  if (!row) throw AppError.notFound('Call result not found');

  const source = contactToSource({
    ...row,
    agentId:
      testCall && !liveRow && !contact
        ? String(testCall.agentId || '')
        : await resolveStoredAgentId(organizationId, row, liveRow ? true : false),
  });
  return transformToHuntloPayload(source, {
    organizationId,
    agentId: source.agentId,
  });
}

type PublicPage = { limit: number; offset: number };

const HAS_CALL = { callId: { $nin: ['', null] } };

type StoredCampaignRow = {
  campaignId: string;
  name: string;
  agentId?: string | null;
  active?: boolean | null;
  accountId?: string | null;
  createdAt?: Date;
};

async function refreshCampaignList(organizationId: string): Promise<void> {
  const account = await getAccountForOrganization(organizationId).catch(() => null);
  if (account) await refreshAccountCampaignsForView(account);
}

async function refreshCampaignCalls(
  organizationId: string,
  campaign: StoredCampaignRow
): Promise<void> {
  const account = await getAccountForCampaign(campaign).catch(() => null);
  if (account && account.organizationId === organizationId) {
    await refreshCampaignCallsForView(account, campaign.campaignId);
  }
}

async function requirePublicCampaign(
  organizationId: string,
  campaignId: string
): Promise<StoredCampaignRow> {
  const id = campaignId.trim();
  if (!id) throw AppError.badRequest('campaignId is required');
  const campaign = await VocallabsCampaignModel.findOne({ organizationId, campaignId: id }).lean();
  if (!campaign) throw AppError.notFound('Campaign not found');
  return campaign;
}

async function toPublicCampaigns(organizationId: string, campaigns: StoredCampaignRow[]) {
  const counts = campaigns.length
    ? await VocallabsCampaignContactModel.aggregate<{
        _id: string;
        contactCount: number;
        callCount: number;
      }>([
        {
          $match: {
            organizationId,
            campaignId: { $in: campaigns.map((campaign) => campaign.campaignId) },
          },
        },
        {
          $group: {
            _id: '$campaignId',
            contactCount: { $sum: 1 },
            callCount: {
              $sum: { $cond: [{ $gt: [{ $ifNull: ['$callId', ''] }, ''] }, 1, 0] },
            },
          },
        },
      ])
    : [];
  const byId = new Map(counts.map((row) => [row._id, row]));

  return campaigns.map((campaign) => ({
    campaignId: campaign.campaignId,
    name: String(campaign.name || '').replace(/vocallabs|rylo/gi, 'Huntlo'),
    agentId: String(campaign.agentId || ''),
    active: campaign.active === true,
    contactCount: byId.get(campaign.campaignId)?.contactCount ?? 0,
    callCount: byId.get(campaign.campaignId)?.callCount ?? 0,
    createdAt: campaign.createdAt ? new Date(campaign.createdAt).toISOString() : null,
  }));
}

export async function listPublicCampaignsForOrg(organizationId: string, page: PublicPage) {
  await refreshCampaignList(organizationId);
  const [campaigns, total] = await Promise.all([
    VocallabsCampaignModel.find({ organizationId })
      .sort({ createdAt: -1, _id: -1 })
      .skip(page.offset)
      .limit(page.limit)
      .lean(),
    VocallabsCampaignModel.countDocuments({ organizationId }),
  ]);
  return {
    items: await toPublicCampaigns(organizationId, campaigns),
    total,
    limit: page.limit,
    offset: page.offset,
  };
}

export async function getPublicCampaignForOrg(organizationId: string, campaignId: string) {
  const stored = await requirePublicCampaign(organizationId, campaignId);
  await refreshCampaignList(organizationId);
  await refreshCampaignCalls(organizationId, stored);
  const campaign = await requirePublicCampaign(organizationId, campaignId);
  const [result] = await toPublicCampaigns(organizationId, [campaign]);
  return result;
}

export async function listPublicCampaignCallsForOrg(
  organizationId: string,
  campaignId: string,
  page: PublicPage
) {
  const campaign = await requirePublicCampaign(organizationId, campaignId);
  await refreshCampaignCalls(organizationId, campaign);

  const filter = { organizationId, campaignId: campaign.campaignId, ...HAS_CALL };
  const [contacts, total] = await Promise.all([
    VocallabsCampaignContactModel.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(page.offset)
      .limit(page.limit)
      .lean(),
    VocallabsCampaignContactModel.countDocuments(filter),
  ]);

  const agentId = String(campaign.agentId || '');
  const items = await transformManyToHuntloPayloads(
    contacts.map((contact) => contactToSource({ ...contact, agentId })),
    { organizationId, agentId }
  );
  return {
    campaignId: campaign.campaignId,
    items,
    total,
    limit: page.limit,
    offset: page.offset,
  };
}

async function resolveStoredAgentId(
  organizationId: string,
  row: { agentId?: string; campaignId?: string },
  isLiveRow: boolean
): Promise<string> {
  if (isLiveRow) return String(row.agentId || '');
  const campaignId = String(row.campaignId || '').trim();
  if (!campaignId) return '';
  const campaign = await VocallabsCampaignModel.findOne({ organizationId, campaignId })
    .select('agentId')
    .lean();
  return String(campaign?.agentId || '');
}

export async function findOrganizationIdForCall(callId: string): Promise<string | null> {
  const id = callId.trim();
  if (!id) return null;
  const [contact, liveRow, testCall] = await Promise.all([
    VocallabsCampaignContactModel.findOne({ callId: id }).select('organizationId').lean(),
    VocallabsLiveRowModel.findOne({ callId: id }).select('organizationId').lean(),
    AgentTestCallModel.findOne({ callId: id }).select('organizationId').lean(),
  ]);
  return contact?.organizationId || liveRow?.organizationId || testCall?.organizationId || null;
}

export async function buildCallSourceFromStored(
  organizationId: string,
  callId: string
): Promise<HuntloCallSource | null> {
  const [contact, liveRow, testCall] = await Promise.all([
    VocallabsCampaignContactModel.findOne({
      callId,
      ...(organizationId ? { organizationId } : {}),
    }).lean(),
    VocallabsLiveRowModel.findOne({
      callId,
      ...(organizationId ? { organizationId } : {}),
    }).lean(),
    findAgentTestCallByCallId(organizationId, callId),
  ]);
  const row = liveRow || contact || testCall;
  if (!row) return null;
  return contactToSource({
    ...row,
    agentId:
      testCall && !liveRow && !contact
        ? String(testCall.agentId || '')
        : await resolveStoredAgentId(
            organizationId || String(row.organizationId || ''),
            row,
            Boolean(liveRow)
          ),
  });
}
