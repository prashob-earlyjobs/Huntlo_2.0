import { randomBytes } from 'node:crypto';

import mongoose from 'mongoose';

import { createRyloAuthToken } from '../../providers/rylo/rylo.auth.js';
import {
  runWithRyloCredentials,
  type RyloCredentialOverride,
} from '../../providers/rylo/rylo.auth-context.js';
import {
  getRyloAiAgent,
  getRyloWalletBalance,
  listAllRyloAiAgents,
  setRyloAgentPostCallWebhook,
  type RyloAiAgent,
} from '../../providers/rylo/rylo.agents.js';
import { listRyloCampaigns } from '../../providers/rylo/rylo.campaigns.js';
import { AppError } from '../../shared/errors/app-error.js';
import { UserModel } from '../auth/user.model.js';
import { decryptJson, encryptJson } from '../integrations/credentials.js';
import { OrganizationModel } from '../organizations/organization.model.js';
import { VocallabsAccountModel, type VocallabsAccountDocument } from './vocallabs-account.model.js';
import { VocallabsCampaignModel } from './vocallabs-campaign.model.js';

export type VocallabsAccount = VocallabsAccountDocument;

/* ------------------------------------------------------------------ linking */

/** Why an account is not linked. Only `not_owner` can be approved by an admin. */
export type AccountWaitingReason =
  | 'no_user'
  | 'unverified'
  | 'inactive'
  | 'organisation_taken'
  | 'not_owner';

type LinkTarget = {
  /** Huntlo login the account is matched to. The provider login may differ. */
  email: string;
  organizationId: string;
  organisation: string;
  ownerUserId: mongoose.Types.ObjectId;
};

/** The organisation this email would link to, and what stops it from linking by itself. */
async function checkLink(
  value: string
): Promise<{ reason: AccountWaitingReason | null; target: LinkTarget | null }> {
  const email = value.trim().toLowerCase();
  const user = await UserModel.findOne({ email, deletedAt: null })
    .select('organizationId role memberStatus emailVerifiedAt')
    .lean();
  if (!user) return { reason: 'no_user', target: null };
  // Email ownership must be proven first, or anyone could claim a client's account.
  if (!user.emailVerifiedAt) return { reason: 'unverified', target: null };
  if (user.memberStatus === 'suspended' || user.memberStatus === 'blocked') {
    return { reason: 'inactive', target: null };
  }
  const organization = await OrganizationModel.findById(user.organizationId)
    .select('name ownerUserId')
    .lean();
  if (!organization) return { reason: 'inactive', target: null };

  const organizationId = String(organization._id);
  const target: LinkTarget = {
    email,
    organizationId,
    organisation: organization.name || '',
    ownerUserId: organization.ownerUserId ?? user._id,
  };
  if (await VocallabsAccountModel.exists({ organizationId })) {
    return { reason: 'organisation_taken', target };
  }
  const owns = organization.ownerUserId
    ? String(organization.ownerUserId) === String(user._id)
    : user.role === 'owner';
  return { reason: owns ? null : 'not_owner', target };
}

async function saveLink(account: VocallabsAccount, target: LinkTarget): Promise<VocallabsAccount> {
  // An email replaced by the matched Huntlo login was the provider login.
  const voiceEmail = account.voiceEmail || (account.email === target.email ? '' : account.email);
  try {
    await VocallabsAccountModel.updateOne(
      { _id: account._id, organizationId: '' },
      {
        $set: {
          email: target.email,
          voiceEmail,
          organizationId: target.organizationId,
          ownerUserId: target.ownerUserId,
          linkedAt: new Date(),
        },
      }
    );
  } catch (error) {
    // Another account took this organisation or email first.
    if ((error as { code?: number }).code !== 11000) throw error;
  }
  return (await VocallabsAccountModel.findById(account._id)) ?? account;
}

/**
 * The link an admin chose by hand: any active, verified member may be picked.
 * `organizationId` is the organisation the admin saw when choosing.
 */
async function requireLinkTarget(email: string, organizationId: string): Promise<LinkTarget> {
  const { reason, target } = await checkLink(email);
  if (!target) {
    throw AppError.validation(
      `${email} must be an active Huntlo user with a verified email before it can be linked.`
    );
  }
  if (target.organizationId !== organizationId) {
    throw AppError.conflict('This user now belongs to a different organisation. Refresh and try again.');
  }
  if (reason === 'organisation_taken') {
    throw AppError.conflict('This organisation already has a calling account.');
  }
  return target;
}

/** Attaches a waiting account to the organisation of its email's verified owner. */
export async function tryLinkAccount(account: VocallabsAccount): Promise<VocallabsAccount> {
  if (account.organizationId) return account;
  const { reason, target } = await checkLink(account.email);
  return target && !reason ? saveLink(account, target) : account;
}

export function callingAccountRequired(): AppError {
  return new AppError(
    409,
    'VOCALLABS_ACCOUNT_REQUIRED',
    'This organisation has no calling account. Ask an admin to add one.'
  );
}

/** The organisation's calling account, or null when none is linked. */
export async function getAccountForOrganization(
  organizationId: string
): Promise<VocallabsAccount | null> {
  const orgId = organizationId.trim();
  if (!orgId) return null;
  const linked = await VocallabsAccountModel.findOne({ organizationId: orgId });
  if (linked) return linked;

  // The client may have signed up after the account was added.
  if (!mongoose.isValidObjectId(orgId)) return null;
  if (!(await VocallabsAccountModel.exists({ organizationId: '' }))) return null;
  const organization = await OrganizationModel.findById(orgId).select('ownerUserId').lean();
  if (!organization?.ownerUserId) return null;
  const owner = await UserModel.findById(organization.ownerUserId).select('email').lean();
  if (!owner?.email) return null;
  const waiting = await VocallabsAccountModel.findOne({
    email: owner.email.trim().toLowerCase(),
    organizationId: '',
  });
  if (!waiting) return null;
  const account = await tryLinkAccount(waiting);
  return account.organizationId === orgId ? account : null;
}

export async function getAccountById(id: string): Promise<VocallabsAccount | null> {
  if (!mongoose.isValidObjectId(id)) return null;
  return VocallabsAccountModel.findById(id);
}

export async function getAccountByWebhookKey(key: string): Promise<VocallabsAccount | null> {
  const value = key.trim();
  if (!value) return null;
  return VocallabsAccountModel.findOne({ webhookKey: value });
}

/* ------------------------------------------------------------------ running */

function credentialsFor(account: VocallabsAccount): RyloCredentialOverride {
  let stored: Record<string, unknown> | null = null;
  try {
    stored = decryptJson(account.encryptedCredentials);
  } catch {
    stored = null;
  }
  const clientId = String(stored?.clientId || '').trim();
  const clientSecret = String(stored?.clientSecret || '').trim();
  if (!clientId || !clientSecret) {
    throw new AppError(
      503,
      'VOCALLABS_ACCOUNT_UNAVAILABLE',
      'The calling account for this organisation is not available. Contact support.'
    );
  }
  return { clientId, clientSecret };
}

/** Runs provider calls inside one account. There is no shared fallback. */
export async function runInAccount<T>(
  account: VocallabsAccount | null,
  fn: () => Promise<T>
): Promise<T> {
  if (!account) throw callingAccountRequired();
  return runWithRyloCredentials(credentialsFor(account), fn);
}

/** The account a stored campaign was created in. */
export async function getAccountForCampaign(campaign: {
  accountId?: string | null;
}): Promise<VocallabsAccount | null> {
  const id = String(campaign.accountId || '').trim();
  if (!id) return null;
  const account = await getAccountById(id);
  if (!account) {
    throw new AppError(
      409,
      'VOCALLABS_ACCOUNT_REMOVED',
      'The calling account for this campaign was removed.'
    );
  }
  return account;
}

/* ------------------------------------------------------------------- agents */

const AGENT_TTL_MS = 60_000;
const AGENT_REFRESH_AFTER_MS = 5_000;
const agentCache = new Map<string, { at: number; agents: RyloAiAgent[] }>();

export async function listAccountAgents(
  account: VocallabsAccount,
  maxAgeMs = AGENT_TTL_MS
): Promise<RyloAiAgent[]> {
  const key = account._id.toHexString();
  const cached = agentCache.get(key);
  if (cached && Date.now() - cached.at < maxAgeMs) return cached.agents;
  const agents = await runInAccount(account, () => listAllRyloAiAgents());
  agentCache.set(key, { at: Date.now(), agents });
  return agents;
}

export async function accountHasAgent(account: VocallabsAccount, agentId: string): Promise<boolean> {
  const id = agentId.trim();
  if (!id) return false;
  if ((await listAccountAgents(account)).some((agent) => agent.id === id)) return true;
  // The agent may have just been created in the calling provider dashboard.
  const fresh = await listAccountAgents(account, AGENT_REFRESH_AFTER_MS);
  return fresh.some((agent) => agent.id === id);
}

/** The organisation account that owns this agent, or null when it does not. */
export async function getAccountForAgent(
  organizationId: string,
  agentId: string
): Promise<VocallabsAccount | null> {
  const account = await getAccountForOrganization(organizationId);
  if (!account) return null;
  return (await accountHasAgent(account, agentId)) ? account : null;
}

/** A user may use agents that belong to their organisation's calling account. */
export async function resolveAgentAccess(input: {
  userId: string;
  organizationId: string;
  agentId: string;
}): Promise<{ account: VocallabsAccount } | null> {
  const account = await getAccountForAgent(input.organizationId, input.agentId);
  return account ? { account } : null;
}

/* -------------------------------------------------------------------- admin */

export function callbackBaseUrl(): string {
  return String(process.env.PUBLIC_API_BASE_URL || process.env.API_PUBLIC_BASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
}

function callbackUrlFor(account: VocallabsAccount): string {
  const base = callbackBaseUrl();
  return base ? `${base}/api/v1/webhooks/vocallabs-post/${account.webhookKey}` : '';
}

async function signIn(clientId: string, clientSecret: string): Promise<string> {
  let id = '';
  try {
    id = (await createRyloAuthToken({ clientId, clientSecret })).id.trim();
  } catch {
    throw AppError.validation('Could not sign in to the calling provider with this Client ID and Secret.');
  }
  if (!id) throw AppError.validation('The calling provider did not return an account id for these keys.');
  return id;
}

function clientIdHint(clientId: string): string {
  return clientId.length <= 8 ? '••••' : `${clientId.slice(0, 4)}…${clientId.slice(-4)}`;
}

function duplicateMessage(error: unknown): never {
  if ((error as { code?: number }).code === 11000) {
    throw AppError.conflict('This email or calling account has already been added.');
  }
  throw error;
}

export async function createVocallabsAccount(input: {
  email: string;
  voiceEmail?: string;
  clientId: string;
  clientSecret: string;
  /** Set when an admin picked the Huntlo account, which links it straight away. */
  organizationId?: string;
  createdBy?: string | null;
}): Promise<VocallabsAccount> {
  const email = input.email.trim().toLowerCase();
  const clientId = input.clientId.trim();
  const clientSecret = input.clientSecret.trim();
  if (!email || !clientId || !clientSecret) {
    throw AppError.validation('Email, Client ID and Client Secret are required.');
  }
  if (await VocallabsAccountModel.exists({ email })) {
    throw AppError.conflict('An account for this email has already been added.');
  }
  // Checked before saving, so a rejected match leaves nothing behind.
  const target = input.organizationId
    ? await requireLinkTarget(email, input.organizationId)
    : null;
  const providerAccountId = await signIn(clientId, clientSecret);
  if (await VocallabsAccountModel.exists({ providerAccountId })) {
    throw AppError.conflict('This calling account is already added under another email.');
  }

  const account = await VocallabsAccountModel.create({
    email,
    voiceEmail: input.voiceEmail ?? '',
    providerAccountId,
    clientIdHint: clientIdHint(clientId),
    encryptedCredentials: encryptJson({ clientId, clientSecret }),
    webhookKey: randomBytes(24).toString('hex'),
    createdBy:
      input.createdBy && mongoose.isValidObjectId(input.createdBy) ? input.createdBy : null,
  }).catch(duplicateMessage);
  return target ? saveLink(account, target) : tryLinkAccount(account);
}

async function requireAccount(id: string): Promise<VocallabsAccount> {
  const account = await getAccountById(id);
  if (!account) throw AppError.notFound('Calling account not found');
  return account;
}

/**
 * Links a waiting account to the Huntlo account an admin chose. Without `email`
 * the email it was added with is used; otherwise the chosen login replaces it.
 */
export async function linkVocallabsAccount(
  id: string,
  { organizationId, email }: { organizationId: string; email?: string }
): Promise<VocallabsAccount> {
  const account = await requireAccount(id);
  if (account.organizationId) {
    if (account.organizationId === organizationId) return account;
    throw AppError.conflict('This account is already linked to another organisation.');
  }
  const target = await requireLinkTarget(email || account.email, organizationId);
  if (await VocallabsAccountModel.exists({ email: target.email, _id: { $ne: account._id } })) {
    throw AppError.conflict('Another calling account is already added for this email.');
  }
  const linked = await saveLink(account, target);
  if (linked.organizationId !== organizationId) {
    throw AppError.conflict('This organisation already has a calling account.');
  }
  return linked;
}

/** Replaces rotated keys. The keys must belong to the same calling account. */
export async function updateVocallabsAccountKeys(
  id: string,
  input: { clientId: string; clientSecret: string; voiceEmail?: string }
): Promise<VocallabsAccount> {
  const account = await requireAccount(id);
  const clientId = input.clientId.trim();
  const clientSecret = input.clientSecret.trim();
  if (!clientId || !clientSecret) {
    throw AppError.validation('Client ID and Client Secret are required.');
  }
  if ((await signIn(clientId, clientSecret)) !== account.providerAccountId) {
    throw AppError.validation('These keys belong to a different calling account.');
  }
  if (input.voiceEmail) account.voiceEmail = input.voiceEmail;
  account.clientIdHint = clientIdHint(clientId);
  account.encryptedCredentials = encryptJson({ clientId, clientSecret });
  account.lastSyncError = '';
  await account.save();
  agentCache.delete(account._id.toHexString());
  return account;
}

/**
 * One-time: campaigns saved before accounts existed belong to this organisation
 * only when that organisation is the one linked to this account. Campaigns that
 * are not in this calling account stay unattached, because it cannot read them.
 */
export async function attachUnassignedCampaigns(
  id: string
): Promise<{ attached: number; skipped: number }> {
  const account = await requireAccount(id);
  if (!account.organizationId) {
    throw AppError.validation('Link this account to an organisation before attaching old campaigns.');
  }
  const unassigned = {
    organizationId: account.organizationId,
    $or: [{ accountId: '' }, { accountId: null }, { accountId: { $exists: false } }],
  };
  const remote = await runInAccount(account, () => listRyloCampaigns());
  const result = await VocallabsCampaignModel.updateMany(
    { ...unassigned, campaignId: { $in: remote.map((campaign) => campaign.id) } },
    { $set: { accountId: account._id.toHexString() } }
  );
  return {
    attached: result.modifiedCount,
    skipped: await VocallabsCampaignModel.countDocuments(unassigned),
  };
}

/**
 * Removes the account but keeps its campaigns and call results. They are detached
 * first, which makes them view-only and lets `attachUnassignedCampaigns` bring
 * them back if the same account is added again.
 */
export async function removeVocallabsAccount(
  id: string
): Promise<{ email: string; campaignsDetached: number }> {
  const account = await requireAccount(id);
  const accountId = account._id.toHexString();
  const detached = await VocallabsCampaignModel.updateMany(
    { accountId },
    { $set: { accountId: '' } }
  );
  await account.deleteOne();
  agentCache.delete(accountId);
  return { email: account.email, campaignsDetached: detached.modifiedCount };
}

export type VocallabsAccountView = {
  id: string;
  email: string;
  voiceEmail: string;
  organizationId: string;
  organisation: string;
  status: 'linked' | 'waiting';
  waitingReason: AccountWaitingReason | null;
  /** The organisation an admin can link this account to, when approval is needed. */
  linkTarget: { organizationId: string; organisation: string } | null;
  linkedAt: string | null;
  clientIdHint: string;
  providerAccountId: string;
  callbackUrl: string;
  callbackApplied: boolean;
  lastSyncedAt: string | null;
  lastSyncError: string;
  createdAt: string | null;
};

export async function accountViews(accounts: VocallabsAccount[]): Promise<VocallabsAccountView[]> {
  const ids = accounts.map((row) => row.organizationId).filter((id) => mongoose.isValidObjectId(id));
  const organizations = ids.length
    ? await OrganizationModel.find({ _id: { $in: ids } })
        .select('name')
        .lean()
    : [];
  const names = new Map(organizations.map((org) => [String(org._id), org.name || '']));
  const checks = new Map(
    await Promise.all(
      accounts
        .filter((row) => !row.organizationId)
        .map(async (row) => [row.email, await checkLink(row.email)] as const)
    )
  );
  const linkTargetFor = (row: VocallabsAccount) => {
    const check = checks.get(row.email);
    if (check?.reason !== 'not_owner' || !check.target) return null;
    const { organizationId, organisation } = check.target;
    return { organizationId, organisation };
  };
  return accounts.map((row) => ({
    id: row._id.toHexString(),
    email: row.email,
    voiceEmail: row.voiceEmail || '',
    organizationId: row.organizationId,
    organisation: names.get(row.organizationId) || '',
    status: row.organizationId ? 'linked' : 'waiting',
    waitingReason: checks.get(row.email)?.reason ?? null,
    linkTarget: linkTargetFor(row),
    linkedAt: row.linkedAt ? row.linkedAt.toISOString() : null,
    clientIdHint: row.clientIdHint,
    providerAccountId: row.providerAccountId,
    callbackUrl: row.callbackUrl || callbackUrlFor(row),
    callbackApplied: Boolean(row.callbackUrl),
    lastSyncedAt: row.lastSyncedAt ? row.lastSyncedAt.toISOString() : null,
    lastSyncError: row.lastSyncError || '',
    createdAt: row.createdAt ? row.createdAt.toISOString() : null,
  }));
}

export async function listVocallabsAccounts(): Promise<VocallabsAccountView[]> {
  const rows = await VocallabsAccountModel.find({}).sort({ createdAt: -1 });
  const accounts: VocallabsAccount[] = [];
  for (const row of rows) accounts.push(await tryLinkAccount(row));
  return accountViews(accounts);
}

export async function getVocallabsAccountBalance(id: string): Promise<{ balance: number | null }> {
  const account = await requireAccount(id);
  return { balance: await runInAccount(account, () => getRyloWalletBalance()) };
}

/* ---------------------------------------------------------------- callbacks */

/** Agents already checked, so the periodic run only reads new ones. */
const checkedAgents = new Set<string>();

function isHuntloCallback(url: string): boolean {
  return /\/api\/v1\/(public\/)?webhooks\/vocallabs/i.test(url);
}

/**
 * Sets this account's callback on its agents. An agent that already posts to a
 * non-Huntlo URL is left alone. With `onlyNew`, only agents without any
 * callback that were not checked before are touched.
 */
export async function applyAccountCallback(
  account: VocallabsAccount,
  url: string,
  options?: { onlyNew?: boolean }
): Promise<{ updated: number; alreadySet: number; keptOwnUrl: string[]; failed: string[] }> {
  const result = { updated: 0, alreadySet: 0, keptOwnUrl: [] as string[], failed: [] as string[] };
  await runInAccount(account, async () => {
    for (const agent of await listAllRyloAiAgents()) {
      const key = `${account._id.toHexString()}:${agent.id}:${url}`;
      if (options?.onlyNew && checkedAgents.has(key)) continue;
      try {
        const details = await getRyloAiAgent(agent.id);
        const current = String(details.record.post_call_webhook_url || '').trim();
        if (current === url) {
          result.alreadySet += 1;
        } else if (!current || (!options?.onlyNew && isHuntloCallback(current))) {
          await setRyloAgentPostCallWebhook(agent.id, url);
          result.updated += 1;
        } else {
          result.keptOwnUrl.push(agent.name);
        }
        checkedAgents.add(key);
      } catch {
        result.failed.push(agent.name);
      }
    }
  });
  return result;
}

/**
 * Makes sure one agent reports its calls to Huntlo, so a new agent does not wait
 * for the periodic run. An agent that posts to a non-Huntlo URL is left alone.
 * Never throws: the call sync still picks up campaign results without a callback.
 */
export async function ensureAgentCallback(
  account: VocallabsAccount,
  agentId: string
): Promise<void> {
  const url = account.callbackUrl || callbackUrlFor(account);
  if (!agentId.trim() || !url.startsWith('https://')) return;
  try {
    await runInAccount(account, async () => {
      const details = await getRyloAiAgent(agentId);
      const current = String(details.record.post_call_webhook_url || '').trim();
      // An older Huntlo address is only replaced by the one an admin applied.
      const outdated =
        Boolean(account.callbackUrl) && current !== url && isHuntloCallback(current);
      if (!current || outdated) await setRyloAgentPostCallWebhook(agentId, url);
    });
  } catch (error) {
    console.info(
      '[vocallabs callback] agent not updated',
      JSON.stringify({ agentId, error: error instanceof Error ? error.message : 'update failed' })
    );
  }
}

export async function setUpVocallabsAccountCallbacks(id: string) {
  const account = await requireAccount(id);
  const url = callbackUrlFor(account);
  if (!url.startsWith('https://')) {
    throw AppError.validation(
      'PUBLIC_API_BASE_URL must be a public https address before callbacks can be set up.'
    );
  }
  const result = await applyAccountCallback(account, url);
  account.callbackUrl = url;
  await account.save();
  return { callbackUrl: url, ...result };
}
