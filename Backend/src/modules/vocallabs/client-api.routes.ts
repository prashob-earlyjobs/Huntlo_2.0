import { Router, type Request } from 'express';
import { z } from 'zod';

import {
  requireAuth,
  requireOrganization,
  requirePermission,
  scopeToOrganizationMiddleware,
} from '../../middleware/auth.js';
import { consumeRateLimit } from '../../middleware/rate-limit.js';
import { getRequestId } from '../../middleware/request-id.js';
import { AppError } from '../../shared/errors/app-error.js';
import { asyncHandler } from '../../shared/http/async-handler.js';
import { successResponse } from '../../shared/http/response.js';
import {
  createClientApiKey,
  getClientDeveloperConfig,
  getHuntloCallResultForOrg,
  getPublicCampaignForOrg,
  listPublicCampaignCallsForOrg,
  listPublicCampaignsForOrg,
  resolveApiKeyOrganization,
  revokeClientApiKey,
  upsertClientWebhook,
} from './client-api.service.js';
import { findStoredRecordingUrl, recordingSignatureMatches } from './client-recording.js';
import { assertPublicWebhookUrl } from './client-webhook-url.js';

const orgAuth = [requireAuth, requireOrganization, scopeToOrganizationMiddleware];

const webhookUrlSchema = z.object({
  url: z.string().trim().url().min(1).max(2000),
  enabled: z.boolean().optional(),
});

export const clientDeveloperRouter = Router();

clientDeveloperRouter.get(
  '/',
  ...orgAuth,
  requirePermission('settings:view', 'settings:manage'),
  asyncHandler(async (req, res) => {
    const organizationId = String(req.organizationId || '');
    const data = await getClientDeveloperConfig(organizationId);
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

clientDeveloperRouter.post(
  '/api-key',
  ...orgAuth,
  requirePermission('settings:manage', 'settings:edit'),
  asyncHandler(async (req, res) => {
    const organizationId = String(req.organizationId || '');
    const data = await createClientApiKey(organizationId, req.userId);
    successResponse(res, data, {
      statusCode: 201,
      meta: { requestId: getRequestId(req) },
    });
  })
);

clientDeveloperRouter.delete(
  '/api-key',
  ...orgAuth,
  requirePermission('settings:manage', 'settings:edit'),
  asyncHandler(async (req, res) => {
    const organizationId = String(req.organizationId || '');
    const data = await revokeClientApiKey(organizationId);
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

clientDeveloperRouter.put(
  '/webhook',
  ...orgAuth,
  requirePermission('settings:manage', 'settings:edit'),
  asyncHandler(async (req, res) => {
    const body = webhookUrlSchema.parse(req.body);
    const organizationId = String(req.organizationId || '');
    const data = await upsertClientWebhook(
      organizationId,
      body.url,
      req.userId,
      body.enabled
    );
    successResponse(res, data, { meta: { requestId: getRequestId(req) } });
  })
);

/**
 * Public poll API — API key auth.
 * Preferred: GET /api/v1/public/calls/:callId
 * Legacy alias: GET /api/v1/public/vocallabs/calls/:callId
 */
export const clientPublicCallRouter = Router();

/** Resolves the organisation behind an API key and applies the shared client rate limit. */
async function authenticateClientApi(req: Request): Promise<string> {
  const headerKey =
    String(req.headers['x-api-key'] || '').trim() ||
    (String(req.headers.authorization || '').startsWith('Bearer ')
      ? String(req.headers.authorization).slice('Bearer '.length).trim()
      : '');

  if (!headerKey) {
    throw AppError.unauthorized('API key required');
  }

  const resolved = await resolveApiKeyOrganization(headerKey);
  if (!resolved) {
    throw AppError.unauthorized('Invalid API key');
  }

  const rate = consumeRateLimit(
    `client-api:${resolved.organizationId}`,
    50,
    60_000
  );
  if (!rate.allowed) {
    throw new AppError(429, 'RATE_LIMITED', 'Rate limit exceeded (50 requests per minute)', {
      meta: { retryAfterSeconds: rate.retryAfterSeconds },
    });
  }

  return resolved.organizationId;
}

clientPublicCallRouter.get(
  '/:callId',
  asyncHandler(async (req, res) => {
    const organizationId = await authenticateClientApi(req);
    const callId = String(req.params.callId || '');
    const data = await getHuntloCallResultForOrg(organizationId, callId);
    // Return the same payload shape that is posted to the client webhook.
    res.status(200).json(data);
  })
);

const publicPageSchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});

/**
 * Public campaign API — API key auth.
 * GET /api/v1/public/campaigns
 * GET /api/v1/public/campaigns/:campaignId
 * GET /api/v1/public/campaigns/:campaignId/calls
 */
export const clientPublicCampaignRouter = Router();

clientPublicCampaignRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const organizationId = await authenticateClientApi(req);
    const page = publicPageSchema.parse(req.query ?? {});
    res.status(200).json(await listPublicCampaignsForOrg(organizationId, page));
  })
);

clientPublicCampaignRouter.get(
  '/:campaignId',
  asyncHandler(async (req, res) => {
    const organizationId = await authenticateClientApi(req);
    const campaignId = String(req.params.campaignId || '');
    res.status(200).json(await getPublicCampaignForOrg(organizationId, campaignId));
  })
);

clientPublicCampaignRouter.get(
  '/:campaignId/calls',
  asyncHandler(async (req, res) => {
    const organizationId = await authenticateClientApi(req);
    const page = publicPageSchema.parse(req.query ?? {});
    const campaignId = String(req.params.campaignId || '');
    res.status(200).json(await listPublicCampaignCallsForOrg(organizationId, campaignId, page));
  })
);

export const clientRecordingRouter = Router();

clientRecordingRouter.get(
  '/:callId',
  asyncHandler(async (req, res) => {
    const callId = String(req.params.callId || '').trim();
    const signature = String(req.query.sig || '').trim();
    if (!callId || !signature || !recordingSignatureMatches(callId, signature)) {
      throw AppError.notFound('Recording not found');
    }
    const recordingUrl = await findStoredRecordingUrl(callId);
    if (!recordingUrl) throw AppError.notFound('Recording not found');
    let target = recordingUrl;
    let upstream: Response | null = null;
    for (let hop = 0; hop < 4; hop += 1) {
      await assertPublicWebhookUrl(target);
      const response = await fetch(target, { redirect: 'manual' });
      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        if (!location) throw AppError.notFound('Recording not found');
        target = new URL(location, target).toString();
        continue;
      }
      upstream = response;
      break;
    }
    if (!upstream?.ok || !upstream.body) {
      throw AppError.notFound('Recording not found');
    }
    // The recording host can label audio as a generic binary, so derive the type
    // and file name from the source file's extension.
    const extension = /\.(wav|mp3|ogg|m4a|webm)$/i.exec(new URL(target).pathname)?.[1]?.toLowerCase();
    const audioTypes: Record<string, string> = {
      wav: 'audio/wav',
      mp3: 'audio/mpeg',
      ogg: 'audio/ogg',
      m4a: 'audio/mp4',
      webm: 'audio/webm',
    };
    const contentType =
      (extension && audioTypes[extension]) || upstream.headers.get('content-type') || 'audio/mpeg';
    const fileName = `recording-${callId.replace(/[^a-zA-Z0-9_-]/g, '')}.${extension || 'mp3'}`;
    res.status(200);
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.setHeader('Cache-Control', 'private, max-age=300');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    const length = upstream.headers.get('content-length');
    if (length) res.setHeader('Content-Length', length);
    const buffer = Buffer.from(await upstream.arrayBuffer());
    res.send(buffer);
  })
);
