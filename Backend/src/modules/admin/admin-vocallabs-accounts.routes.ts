import { Router } from 'express';
import { z } from 'zod';

import { requireAuth } from '../../middleware/auth.js';
import { getRequestId } from '../../middleware/request-id.js';
import { RyloRequestError } from '../../providers/rylo/rylo.agents.js';
import { AppError } from '../../shared/errors/app-error.js';
import { asyncHandler } from '../../shared/http/async-handler.js';
import { successResponse } from '../../shared/http/response.js';
import {
  accountViews,
  attachUnassignedCampaigns,
  createVocallabsAccount,
  getVocallabsAccountBalance,
  linkVocallabsAccount,
  listVocallabsAccounts,
  removeVocallabsAccount,
  setUpVocallabsAccountCallbacks,
  updateVocallabsAccountKeys,
} from '../vocallabs/vocallabs-account.service.js';
import { recordAdminMutation } from './admin-audit.js';
import { requireAdmin, requireAdminPermission } from './require-admin.js';

const adminAuth = [requireAuth, requireAdmin, requireAdminPermission('admin:settings:write')];

const emailSchema = z.string().trim().toLowerCase().email().max(200);

const keysSchema = z.object({
  clientId: z.string().trim().min(1).max(200),
  clientSecret: z.string().trim().min(1).max(400),
  voiceEmail: emailSchema.optional(),
});

const organizationIdSchema = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-f\d]{24}$/, 'Invalid organisation id');

const createSchema = keysSchema.extend({
  email: emailSchema,
  organizationId: organizationIdSchema.optional(),
});

const linkSchema = z.object({
  organizationId: organizationIdSchema,
  email: emailSchema.optional(),
});

async function withProviderErrors<T>(task: Promise<T>): Promise<T> {
  try {
    return await task;
  } catch (error) {
    if (error instanceof RyloRequestError) {
      throw new AppError(error.statusCode, error.code, error.message);
    }
    throw error;
  }
}

/** Client calling accounts. Secrets are write-only and never returned. */
export const adminVocallabsAccountsRouter = Router();

adminVocallabsAccountsRouter.get(
  '/',
  ...adminAuth,
  asyncHandler(async (req, res) => {
    const items = await listVocallabsAccounts();
    successResponse(res, { items }, { meta: { requestId: getRequestId(req) } });
  })
);

adminVocallabsAccountsRouter.post(
  '/',
  ...adminAuth,
  asyncHandler(async (req, res) => {
    const body = createSchema.parse(req.body ?? {});
    const account = await createVocallabsAccount({ ...body, createdBy: req.auth?.sub ?? null });
    const [data] = await accountViews([account]);
    await recordAdminMutation(req, {
      action: 'admin.vocallabs_account.created',
      metadata: {
        id: data?.id,
        email: body.email,
        status: data?.status,
        organizationId: data?.organizationId,
      },
    });
    successResponse(res, data, { statusCode: 201, meta: { requestId: getRequestId(req) } });
  })
);

adminVocallabsAccountsRouter.put(
  '/:id/keys',
  ...adminAuth,
  asyncHandler(async (req, res) => {
    const id = String(req.params.id || '').trim();
    const body = keysSchema.parse(req.body ?? {});
    const account = await updateVocallabsAccountKeys(id, body);
    const [data] = await accountViews([account]);
    await recordAdminMutation(req, {
      action: 'admin.vocallabs_account.keys_updated',
      metadata: { id },
    });
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminVocallabsAccountsRouter.post(
  '/:id/link',
  ...adminAuth,
  asyncHandler(async (req, res) => {
    const id = String(req.params.id || '').trim();
    const body = linkSchema.parse(req.body ?? {});
    const account = await linkVocallabsAccount(id, body);
    const [data] = await accountViews([account]);
    await recordAdminMutation(req, {
      action: 'admin.vocallabs_account.linked',
      metadata: { id, email: account.email, organizationId: body.organizationId },
    });
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminVocallabsAccountsRouter.delete(
  '/:id',
  ...adminAuth,
  asyncHandler(async (req, res) => {
    const id = String(req.params.id || '').trim();
    const { email, campaignsDetached } = await removeVocallabsAccount(id);
    await recordAdminMutation(req, {
      action: 'admin.vocallabs_account.removed',
      metadata: { id, email, campaignsDetached },
    });
    successResponse(
      res,
      { removed: true, campaignsDetached },
      { meta: { requestId: getRequestId(req) } }
    );
  })
);

adminVocallabsAccountsRouter.get(
  '/:id/balance',
  ...adminAuth,
  asyncHandler(async (req, res) => {
    const id = String(req.params.id || '').trim();
    const data = await withProviderErrors(getVocallabsAccountBalance(id));
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminVocallabsAccountsRouter.post(
  '/:id/campaigns',
  ...adminAuth,
  asyncHandler(async (req, res) => {
    const id = String(req.params.id || '').trim();
    const data = await withProviderErrors(attachUnassignedCampaigns(id));
    await recordAdminMutation(req, {
      action: 'admin.vocallabs_account.campaigns_attached',
      metadata: { id, attached: data.attached, skipped: data.skipped },
    });
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminVocallabsAccountsRouter.post(
  '/:id/callbacks',
  ...adminAuth,
  asyncHandler(async (req, res) => {
    const id = String(req.params.id || '').trim();
    const data = await withProviderErrors(setUpVocallabsAccountCallbacks(id));
    await recordAdminMutation(req, {
      action: 'admin.vocallabs_account.callbacks_set',
      metadata: { id, updated: data.updated, failed: data.failed.length },
    });
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);
