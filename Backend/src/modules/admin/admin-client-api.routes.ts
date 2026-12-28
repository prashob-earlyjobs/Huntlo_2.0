import { Router } from 'express';
import { z } from 'zod';

import { requireAuth } from '../../middleware/auth.js';
import { getRequestId } from '../../middleware/request-id.js';
import { asyncHandler } from '../../shared/http/async-handler.js';
import { successResponse } from '../../shared/http/response.js';
import {
  adminRevokeClientApiKey,
  adminUpdateClientWebhook,
  listAllClientApiKeys,
  listAllClientWebhooks,
  listClientWebhookDeliveries,
} from '../vocallabs/client-api.service.js';
import {
  deleteClientApiTransform,
  listClientApiTransforms,
  resolveClientApiTransform,
  upsertClientApiTransform,
} from '../vocallabs/client-api-transform.service.js';
import { resendClientWebhookDelivery } from '../vocallabs/client-api-forward.service.js';
import { syncCompletedCampaignCalls } from '../vocallabs/campaign-call-sync.service.js';
import { recordAdminMutation } from './admin-audit.js';
import { requireAdmin, requireAdminPermission } from './require-admin.js';

const adminAuth = [requireAuth, requireAdmin];

const listQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).optional(),
  offset: z.coerce.number().int().min(0).optional(),
  organizationId: z.string().trim().max(40).optional(),
});

const updateWebhookSchema = z.object({
  url: z.string().trim().url().max(2000).optional(),
  enabled: z.boolean().optional(),
});

const transformQuerySchema = z.object({
  organizationId: z.string().trim().max(40).optional().default(''),
  agentId: z.string().trim().max(80).optional().default(''),
});

const transformSchema = z.object({
  organizationId: z.string().trim().max(40).optional().default(''),
  agentId: z.string().trim().max(80).optional().default(''),
  fieldMap: z.record(z.string().trim().min(1).max(80), z.string().trim().min(1).max(120)),
});

export const adminClientApiRouter = Router();

adminClientApiRouter.get(
  '/api-keys',
  ...adminAuth,
  requireAdminPermission('admin:settings:write'),
  asyncHandler(async (req, res) => {
    const query = listQuerySchema.parse(req.query);
    const data = await listAllClientApiKeys(query);
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminClientApiRouter.post(
  '/api-keys/:id/revoke',
  ...adminAuth,
  requireAdminPermission('admin:settings:write'),
  asyncHandler(async (req, res) => {
    const id = String(req.params.id || '').trim();
    const data = await adminRevokeClientApiKey(id);
    await recordAdminMutation(req, {
      action: 'admin.client_api_key.revoked',
      metadata: { id, organizationId: data.organizationId },
    });
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminClientApiRouter.get(
  '/webhooks',
  ...adminAuth,
  requireAdminPermission('admin:settings:write'),
  asyncHandler(async (req, res) => {
    const query = listQuerySchema.parse(req.query);
    const data = await listAllClientWebhooks(query);
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminClientApiRouter.patch(
  '/webhooks/:organizationId',
  ...adminAuth,
  requireAdminPermission('admin:settings:write'),
  asyncHandler(async (req, res) => {
    const organizationId = String(req.params.organizationId || '').trim();
    const body = updateWebhookSchema.parse(req.body ?? {});
    const data = await adminUpdateClientWebhook(organizationId, body, req.userId);
    await recordAdminMutation(req, {
      action: 'admin.client_webhook.updated',
      metadata: { organizationId },
    });
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminClientApiRouter.get(
  '/deliveries',
  ...adminAuth,
  requireAdminPermission('admin:settings:write'),
  asyncHandler(async (req, res) => {
    const query = listQuerySchema.parse(req.query);
    await syncCompletedCampaignCalls().catch(() => undefined);
    const data = await listClientWebhookDeliveries(query);
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminClientApiRouter.post(
  '/deliveries/:id/resend',
  ...adminAuth,
  requireAdminPermission('admin:settings:write'),
  asyncHandler(async (req, res) => {
    const id = String(req.params.id || '').trim();
    const data = await resendClientWebhookDelivery(id);
    await recordAdminMutation(req, {
      action: 'admin.client_webhook_delivery.resent',
      metadata: { id, status: data.status },
    });
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminClientApiRouter.get(
  '/transforms',
  ...adminAuth,
  requireAdminPermission('admin:settings:write'),
  asyncHandler(async (req, res) => {
    const query = listQuerySchema.parse(req.query);
    const data = await listClientApiTransforms(query);
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminClientApiRouter.get(
  '/transform',
  ...adminAuth,
  requireAdminPermission('admin:settings:write'),
  asyncHandler(async (req, res) => {
    const query = transformQuerySchema.parse(req.query);
    // Resolve with fallback so the editor shows what clients currently receive.
    const data = await resolveClientApiTransform({
      organizationId: query.organizationId,
      agentId: query.agentId,
    });
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminClientApiRouter.put(
  '/transform',
  ...adminAuth,
  requireAdminPermission('admin:settings:write'),
  asyncHandler(async (req, res) => {
    const body = transformSchema.parse(req.body ?? {});
    const data = await upsertClientApiTransform(
      body.fieldMap,
      { organizationId: body.organizationId, agentId: body.agentId },
      req.userId
    );
    await recordAdminMutation(req, {
      action: 'admin.client_api_transform.updated',
      metadata: {
        organizationId: data.organizationId || null,
        agentId: data.agentId || null,
        fields: Object.keys(data.fieldMap).length,
      },
    });
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

adminClientApiRouter.delete(
  '/transform',
  ...adminAuth,
  requireAdminPermission('admin:settings:write'),
  asyncHandler(async (req, res) => {
    const query = transformQuerySchema.parse(req.query);
    const data = await deleteClientApiTransform({
      organizationId: query.organizationId,
      agentId: query.agentId,
    });
    await recordAdminMutation(req, {
      action: 'admin.client_api_transform.deleted',
      metadata: {
        organizationId: data.organizationId || null,
        agentId: data.agentId || null,
        deleted: data.deleted,
      },
    });
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);
