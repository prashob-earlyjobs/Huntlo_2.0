import fs from 'node:fs/promises';

import { Router, type Request } from 'express';
import { z } from 'zod';

import {
  requireAuth,
  requireOrganization,
  requirePermission,
  scopeToOrganizationMiddleware,
} from '../../middleware/auth.js';
import { getRequestId } from '../../middleware/request-id.js';
import { emitAiCallUpdated } from '../../realtime/events.js';
import { AppError } from '../../shared/errors/app-error.js';
import { asyncHandler } from '../../shared/http/async-handler.js';
import { successResponse } from '../../shared/http/response.js';
import {
  refreshAccountCampaignsForView,
  refreshCampaignCallsForView,
} from './vocallabs-account-sync.service.js';
import {
  callingAccountRequired,
  ensureAgentCallback,
  getAccountForCampaign,
  getAccountForOrganization,
  listAccountAgents,
  resolveAgentAccess,
  runInAccount,
} from './vocallabs-account.service.js';
import { assignedAgentSummaryFromRylo } from './assigned-agent-summary.js';
import { createImportUpload } from '../../middleware/upload.js';
import {
  addCampaignContactsFromCsv,
  addCampaignContactsFromFile,
  buildSampleContactsCsv,
  hasLaunchableContacts,
  listCampaignContacts,
  markCampaignContactsCallInitiated,
  requiredSampleColumns,
} from './campaign-contacts.js';
import {
  getStoredVocallabsCampaign,
  listStoredVocallabsCampaigns,
  markCampaignActive,
  saveCampaignContactGroup,
  saveVocallabsCampaign,
  type StoredVocallabsCampaign,
} from './vocallabs-campaigns.service.js';
import {
  activateRyloCampaign,
  attachRyloCampaignContactGroup,
  createRyloCampaign,
  createRyloCampaignContactGroup,
  getRyloAiAgent,
  listRyloCampaigns,
  updateRyloAiAgent,
  RyloRequestError,
  createRyloTestContact,
  type RyloAiAgent,
  type RyloCampaign,
} from '../../providers/rylo/index.js';
import { listRyloPostCallDataKeys } from '../../providers/rylo/rylo.post-call-data.js';
import { saveAgentTestCall } from './agent-test-call.service.js';

const updateAssignedAgentSchema = z.object({
  welcomeMessage: z.string().max(8_000),
  agentPrompt: z.string().max(80_000),
});

const PROMPT_PLACEHOLDER = /\{\{\s*([A-Za-z0-9_]+)\s*\}\}/g;

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function promptVariableKeys(...texts: string[]): string[] {
  const keys: string[] = [];
  const seen = new Set<string>();
  for (const text of texts) {
    for (const match of text.matchAll(PROMPT_PLACEHOLDER)) {
      const key = match[1]?.trim();
      if (!key || key === 'contact_id' || seen.has(key)) continue;
      seen.add(key);
      keys.push(key);
    }
  }
  return keys;
}

function inputsForScript(
  existing: unknown,
  contactId: string,
  keys: string[]
): Record<string, unknown> {
  const current = asRecord(existing);
  const inputs: Record<string, unknown> = {};
  const savedContactId =
    contactId || (typeof current.contact_id === 'string' ? current.contact_id.trim() : '');
  if (savedContactId) inputs.contact_id = savedContactId;
  for (const key of keys) {
    const previous = current[key];
    inputs[key] =
      previous && typeof previous === 'object'
        ? previous
        : { key, about: `Value for ${key.replace(/_/g, ' ')}` };
  }
  return inputs;
}

const testAssignedAgentSchema = z.object({
  phone: z.string().trim().min(8).max(32),
  values: z.record(z.string(), z.string().max(500)).optional(),
});

const createCampaignSchema = z.object({
  name: z.string().trim().min(1).max(120),
  agentId: z.string().trim().min(1).max(80),
});

const uploadContactsSchema = z.object({
  csv: z.string().trim().min(1).max(200_000),
});

const contactFileUpload = createImportUpload().single('file');

function customerError(error: RyloRequestError): AppError {
  const message =
    error.code === 'RYLO_AUTH_FAILED'
      ? 'Could not reach the calling service. Try again.'
      : error.message.replace(/\bVocallabs\b/gi, 'Huntlo').replace(/\bRylo\b/gi, 'Huntlo');
  return new AppError(error.statusCode, error.code, message);
}

function campaignFromStored(row: StoredVocallabsCampaign): RyloCampaign {
  return {
    id: row.campaignId,
    name: row.name,
    agentId: row.agentId,
    agentName: '',
    active: row.active,
    concurrency: null,
    pendingCount: 0,
    contactCount: 0,
    createdAt: row.createdAt,
  };
}

function campaignIsReadOnly(campaign: { accountId?: string | null }): boolean {
  return !String(campaign.accountId || '').trim();
}

function rejectReadOnlyCampaign(campaign: { accountId?: string | null }): void {
  if (!campaignIsReadOnly(campaign)) return;
  throw new AppError(
    409,
    'VOCALLABS_CAMPAIGN_READ_ONLY',
    'This campaign belongs to a previous calling account and can only be viewed.'
  );
}

/** The account to use for an agent the caller may access; 404 otherwise. */
async function requireAgent(req: Request, agentId: string) {
  const account = await getAccountForOrganization(req.organizationId!);
  if (!account) throw callingAccountRequired();
  const access = await resolveAgentAccess({
    userId: req.userId!,
    organizationId: req.organizationId!,
    agentId,
  });
  if (!access) throw AppError.notFound('Agent not found');
  return access;
}

const orgAuth = [requireAuth, requireOrganization, scopeToOrganizationMiddleware];
const readPerm = requirePermission('outreach:view', 'outreach:manage');
const testPerm = requirePermission(
  'outreach:create',
  'outreach:edit',
  'outreach:launch',
  'outreach:manage'
);

export const vocallabsRouter = Router();

vocallabsRouter.get(
  '/campaigns',
  ...orgAuth,
  readPerm,
  asyncHandler(async (req, res) => {
    const account = await getAccountForOrganization(req.organizationId!);
    if (account) await refreshAccountCampaignsForView(account);
    const stored = await listStoredVocallabsCampaigns(req.organizationId!);

    // Live details come from whichever account each campaign was created in.
    const liveById = new Map<string, RyloCampaign>();
    const accountIds = [...new Set(stored.map((row) => row.accountId ?? '').filter(Boolean))];
    await Promise.all(
      accountIds.map(async (accountId) => {
        try {
          const owner = await getAccountForCampaign({ accountId });
          const live = await runInAccount(owner, () => listRyloCampaigns());
          for (const campaign of live) liveById.set(campaign.id, campaign);
        } catch (error) {
          // The stored campaigns are still shown when the provider cannot be read.
          if (!(error instanceof RyloRequestError) && !(error instanceof AppError)) throw error;
        }
      })
    );
    const items = stored.map((row) => {
      const live = liveById.get(row.campaignId) ?? campaignFromStored(row);
      return { ...live, active: live.active || row.active, readOnly: campaignIsReadOnly(row) };
    });
    successResponse(res, { items }, { meta: { requestId: getRequestId(req) } });
  })
);

vocallabsRouter.post(
  '/campaigns',
  ...orgAuth,
  testPerm,
  asyncHandler(async (req, res) => {
    const body = createCampaignSchema.parse(req.body ?? {});
    const { account } = await requireAgent(req, body.agentId);
    try {
      const data = await runInAccount(account, () =>
        createRyloCampaign({ name: body.name, agentId: body.agentId })
      );
      await saveVocallabsCampaign({
        organizationId: req.organizationId!,
        userId: req.userId!,
        campaignId: data.id,
        name: data.name,
        agentId: data.agentId,
        accountId: account?._id.toHexString(),
      });
      successResponse(res, data, { statusCode: 201, meta: { requestId: getRequestId(req) } });
    } catch (error) {
      if (error instanceof RyloRequestError) throw customerError(error);
      throw error;
    }
  })
);

const COLUMN_TTL_MS = 10 * 60_000;
const columnCache = new Map<string, { at: number; columns: string[] }>();

async function columnsForCampaign(organizationId: string, campaignId: string): Promise<string[]> {
  const campaign = await getStoredVocallabsCampaign(organizationId, campaignId);
  if (!campaign) throw AppError.notFound('Campaign not found');
  if (!campaign.agentId || campaignIsReadOnly(campaign)) return requiredSampleColumns({ texts: [] });
  const cached = columnCache.get(campaign.agentId);
  if (cached && Date.now() - cached.at < COLUMN_TTL_MS) return cached.columns;
  try {
    const account = await getAccountForCampaign(campaign);
    const agent = await runInAccount(account, () => getRyloAiAgent(campaign.agentId));
    const columns = requiredSampleColumns({
      inputsNeeded: agent.record?.inputs_needed,
      texts: [agent.welcomeMessage, agent.agentPrompt, agent.analyticsPrompt],
    });
    columnCache.set(campaign.agentId, { at: Date.now(), columns });
    return columns;
  } catch (error) {
    if (cached) return cached.columns;
    if (error instanceof RyloRequestError) throw customerError(error);
    throw error;
  }
}

vocallabsRouter.get(
  '/campaigns/:id/contact-sample',
  ...orgAuth,
  readPerm,
  asyncHandler(async (req, res) => {
    const columns = await columnsForCampaign(req.organizationId!, String(req.params.id || ''));
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="campaign-contacts.csv"');
    res.send(buildSampleContactsCsv(columns));
  })
);

async function requireLaunchCampaign(organizationId: string, campaignId: string) {
  const campaign = await getStoredVocallabsCampaign(organizationId, campaignId);
  if (!campaign) throw AppError.notFound('Campaign not found');
  rejectReadOnlyCampaign(campaign);
  const { items } = await listCampaignContacts(organizationId, campaignId);
  // Numbers imported from the calling provider dashboard are already queued or called there.
  const contacts = items.filter((contact) => !contact.imported);
  if (!contacts.length) {
    throw AppError.validation(
      items.length
        ? 'These numbers are managed in your calling dashboard. Upload candidates here to launch from Huntlo.'
        : 'Add candidates before launching.'
    );
  }
  return { campaign, contacts, account: await getAccountForCampaign(campaign) };
}

const contactsQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(25),
    all: z
      .union([z.literal('1'), z.literal('true'), z.literal('0'), z.literal('false'), z.boolean()])
      .optional()
      .transform((value) => value === true || value === '1' || value === 'true'),
  })
  .transform((query) => ({
    page: query.page,
    limit: query.limit,
    all: Boolean(query.all),
  }));

vocallabsRouter.post(
  '/campaigns/:id/launch/group',
  ...orgAuth,
  testPerm,
  asyncHandler(async (req, res) => {
    const campaignId = String(req.params.id || '');
    const { campaign, contacts, account } = await requireLaunchCampaign(
      req.organizationId!,
      campaignId
    );
    try {
      const launched = await runInAccount(account, () =>
        createRyloCampaignContactGroup({ campaignName: campaign.name, contacts })
      );
      await saveCampaignContactGroup({
        organizationId: req.organizationId!,
        campaignId,
        groupId: launched.groupId,
        groupName: launched.groupName,
      });
      successResponse(res, launched, { statusCode: 201, meta: { requestId: getRequestId(req) } });
    } catch (error) {
      if (error instanceof RyloRequestError) throw customerError(error);
      throw error;
    }
  })
);

vocallabsRouter.post(
  '/campaigns/:id/launch/attach',
  ...orgAuth,
  testPerm,
  asyncHandler(async (req, res) => {
    const campaignId = String(req.params.id || '');
    const { campaign, contacts, account } = await requireLaunchCampaign(
      req.organizationId!,
      campaignId
    );
    try {
      await runInAccount(account, () =>
        attachRyloCampaignContactGroup({
          campaignId: campaign.campaignId,
          groupId: campaign.contactGroupId,
          contacts,
        })
      );
      successResponse(res, { attached: true }, { meta: { requestId: getRequestId(req) } });
    } catch (error) {
      if (error instanceof RyloRequestError) throw customerError(error);
      throw error;
    }
  })
);

vocallabsRouter.post(
  '/campaigns/:id/launch/start',
  ...orgAuth,
  testPerm,
  asyncHandler(async (req, res) => {
    const campaignId = String(req.params.id || '');
    const campaign = await getStoredVocallabsCampaign(req.organizationId!, campaignId);
    if (!campaign) throw AppError.notFound('Campaign not found');
    rejectReadOnlyCampaign(campaign);
    try {
      const account = await getAccountForCampaign(campaign);
      // Covers agents made in the calling provider dashboard; must be set before calls end.
      if (account) await ensureAgentCallback(account, campaign.agentId);
      await runInAccount(account, () => activateRyloCampaign(campaign.campaignId));
      await markCampaignActive(req.organizationId!, campaign.campaignId);
      await markCampaignContactsCallInitiated(req.organizationId!, campaignId);
      emitAiCallUpdated({
        organizationId: req.organizationId!,
        campaignId,
        contactId: '',
        callStatus: 'call initiated',
      });
      successResponse(res, { active: true }, { meta: { requestId: getRequestId(req) } });
    } catch (error) {
      if (error instanceof RyloRequestError) throw customerError(error);
      throw error;
    }
  })
);

vocallabsRouter.get(
  '/campaigns/:id/contacts',
  ...orgAuth,
  readPerm,
  asyncHandler(async (req, res) => {
    const campaignId = String(req.params.id || '');
    const query = contactsQuerySchema.parse(req.query ?? {});
    const campaign = await getStoredVocallabsCampaign(req.organizationId!, campaignId);
    // A removed or unattached account still leaves the contacts already stored readable.
    const account =
      campaign && !campaignIsReadOnly(campaign)
        ? await getAccountForCampaign(campaign).catch(() => undefined)
        : undefined;
    if (account) await refreshCampaignCallsForView(account, campaignId);
    const page = await listCampaignContacts(
      req.organizationId!,
      campaignId,
      query.all ? undefined : { page: query.page, limit: query.limit }
    );
    const answerColumns =
      campaign?.agentId && account
        ? await runInAccount(account, () => listRyloPostCallDataKeys(campaign.agentId)).catch(
            () => []
          )
        : [];
    successResponse(
      res,
      {
        items: page.items,
        launchable: await hasLaunchableContacts(req.organizationId!, campaignId),
        answerColumns,
        pagination: {
          page: page.page,
          limit: page.limit,
          total: page.total,
          totalPages: page.totalPages,
        },
      },
      { meta: { requestId: getRequestId(req) } }
    );
  })
);

vocallabsRouter.post(
  '/campaigns/:id/contacts',
  ...orgAuth,
  testPerm,
  contactFileUpload,
  asyncHandler(async (req, res) => {
    const campaignId = String(req.params.id || '');
    const campaign = await getStoredVocallabsCampaign(req.organizationId!, campaignId);
    if (!campaign) throw AppError.notFound('Campaign not found');
    rejectReadOnlyCampaign(campaign);
    const columns = await columnsForCampaign(req.organizationId!, campaignId);
    if (req.file) {
      try {
        const buffer = await fs.readFile(req.file.path);
        const items = await addCampaignContactsFromFile({
          organizationId: req.organizationId!,
          campaignId,
          filename: req.file.originalname,
          buffer,
          columns,
        });
        successResponse(res, { items }, { statusCode: 201, meta: { requestId: getRequestId(req) } });
      } finally {
        await fs.unlink(req.file.path).catch(() => undefined);
      }
      return;
    }
    const body = uploadContactsSchema.parse(req.body ?? {});
    const items = await addCampaignContactsFromCsv({
      organizationId: req.organizationId!,
      campaignId,
      csv: body.csv,
      columns,
    });
    successResponse(res, { items }, { statusCode: 201, meta: { requestId: getRequestId(req) } });
  })
);

vocallabsRouter.get(
  '/agents',
  ...orgAuth,
  readPerm,
  asyncHandler(async (req, res) => {
    const account = await getAccountForOrganization(req.organizationId!);
    if (!account) throw callingAccountRequired();

    let own: RyloAiAgent[] = [];
    try {
      own = await listAccountAgents(account);
    } catch (error) {
      if (error instanceof RyloRequestError) throw customerError(error);
      throw error;
    }
    const items = await Promise.all(
      own.map(async (agent) => {
        const item = {
          id: agent.id,
          name: agent.name,
          assignedAt: agent.createdAt,
          language: '',
          createdAt: agent.createdAt,
          updatedAt: null,
          status: 'Active',
          avatarUrl: null,
        };
        try {
          const details = await runInAccount(account, () => getRyloAiAgent(item.id));
          return assignedAgentSummaryFromRylo(item, details);
        } catch {
          return item;
        }
      })
    );
    successResponse(res, { items }, { meta: { requestId: getRequestId(req) } });
  })
);

vocallabsRouter.get(
  '/agents/:id',
  ...orgAuth,
  readPerm,
  asyncHandler(async (req, res) => {
    const id = String(req.params.id || '').trim();
    const { account } = await requireAgent(req, id);
    try {
      const data = await runInAccount(account, () => getRyloAiAgent(id));
      successResponse(res, data, { meta: { requestId: getRequestId(req) } });
    } catch (error) {
      if (error instanceof RyloRequestError) throw customerError(error);
      throw error;
    }
  })
);

vocallabsRouter.patch(
  '/agents/:id',
  ...orgAuth,
  testPerm,
  asyncHandler(async (req, res) => {
    const id = String(req.params.id || '').trim();
    const { account } = await requireAgent(req, id);
    const body = updateAssignedAgentSchema.parse(req.body ?? {});
    try {
      const fresh = await runInAccount(account, async () => {
        const agent = await getRyloAiAgent(id);
        const keys = promptVariableKeys(body.welcomeMessage, body.agentPrompt);
        await updateRyloAiAgent({
          agentId: id,
          name: agent.name,
          contactId: agent.contactId,
          welcomeMessage: body.welcomeMessage,
          agentPrompt: body.agentPrompt,
          analyticsPrompt: agent.analyticsPrompt,
          language: agent.language,
          callTokenId: agent.callTokenId,
          voiceId: agent.voiceId,
          inputsNeeded: inputsForScript(agent.record.inputs_needed, agent.contactId, keys),
        });
        return getRyloAiAgent(id);
      });
      successResponse(
        res,
        {
          ...fresh,
          welcomeMessage: body.welcomeMessage.trim(),
          agentPrompt: body.agentPrompt.trim(),
        },
        { meta: { requestId: getRequestId(req) } }
      );
    } catch (error) {
      if (error instanceof RyloRequestError) throw customerError(error);
      throw error;
    }
  })
);

vocallabsRouter.post(
  '/agents/:id/test',
  ...orgAuth,
  testPerm,
  asyncHandler(async (req, res) => {
    const id = String(req.params.id || '').trim();
    const { account } = await requireAgent(req, id);
    const body = testAssignedAgentSchema.parse(req.body ?? {});
    try {
      const data = await runInAccount(account, () =>
        createRyloTestContact({
          agentId: id,
          phone: body.phone,
          values: body.values ?? {},
        })
      );
      await saveAgentTestCall({
        organizationId: req.organizationId,
        agentId: id,
        phone: body.phone,
        callId: data.callId,
        prospectId: data.prospectId,
        source: 'user',
      });
      successResponse(res, data, { meta: { requestId: getRequestId(req) } });
    } catch (error) {
      if (error instanceof RyloRequestError) throw customerError(error);
      throw error;
    }
  })
);
