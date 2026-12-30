import { Router } from 'express';
import { z } from 'zod';

import {
  requireAuth,
  requireOrganization,
  requirePermission,
  scopeToOrganizationMiddleware,
} from '../../middleware/auth.js';
import { getRequestId } from '../../middleware/request-id.js';
import { AppError } from '../../shared/errors/app-error.js';
import { asyncHandler } from '../../shared/http/async-handler.js';
import { successResponse } from '../../shared/http/response.js';
import {
  createLiveAgent,
  deleteLiveAgent,
  listLiveAgents,
  setLiveAgentEnabled,
  updateLiveAgent,
} from './live-agents.service.js';
import { listLiveRows } from './live-rows.service.js';
import {
  createLiveSheet,
  deleteLiveSheet,
  getLiveSheet,
  getLiveSheetAgentFields,
  listLiveSheets,
  updateLiveSheet,
} from './live-sheets.service.js';
import { retryLiveRowDial, syncLiveSheet } from './live-sheet-sync.service.js';

const orgAuth = [requireAuth, requireOrganization, scopeToOrganizationMiddleware];
const readPerm = requirePermission('outreach:view', 'outreach:manage');
const writePerm = requirePermission(
  'outreach:create',
  'outreach:edit',
  'outreach:launch',
  'outreach:manage'
);

const createLiveAgentSchema = z.object({
  agentId: z.string().trim().min(1).max(80),
  name: z.string().trim().min(1).max(120),
  requiredFields: z.array(z.string().trim().min(1).max(80)).max(40).optional(),
});

const toggleLiveAgentSchema = z.object({
  enabledForLive: z.boolean(),
});

const updateLiveAgentSchema = z
  .object({
    name: z.string().trim().min(1).max(120).optional(),
    agentId: z.string().trim().min(1).max(80).optional(),
    requiredFields: z.array(z.string().trim().min(1).max(80)).max(40).optional(),
    enabledForLive: z.boolean().optional(),
  })
  .refine(
    (body) =>
      body.name !== undefined ||
      body.agentId !== undefined ||
      body.requiredFields !== undefined ||
      body.enabledForLive !== undefined,
    { message: 'Provide at least one field to update.' }
  );

const columnMappingSchema = z.object({
  field: z.string().trim().min(1).max(80),
  column: z.string().trim().min(1).max(120),
});

const createLiveSheetSchema = z.object({
  displayName: z.string().trim().max(120).optional(),
  sheetUrl: z.string().trim().url().max(500),
  sheetTabName: z.string().trim().min(1).max(120),
  agentId: z.string().trim().min(1).max(80),
  columnMapping: z.array(columnMappingSchema).min(2).max(40),
});

const updateLiveSheetSchema = z
  .object({
    displayName: z.string().trim().max(120).optional(),
    sheetUrl: z.string().trim().url().max(500).optional(),
    sheetTabName: z.string().trim().min(1).max(120).optional(),
    agentId: z.string().trim().min(1).max(80).optional(),
    columnMapping: z.array(columnMappingSchema).min(2).max(40).optional(),
    active: z.boolean().optional(),
  })
  .refine(
    (body) =>
      body.displayName !== undefined ||
      body.sheetUrl !== undefined ||
      body.sheetTabName !== undefined ||
      body.agentId !== undefined ||
      body.columnMapping !== undefined ||
      body.active !== undefined,
    { message: 'Provide at least one field to update.' }
  );

export const vocallabsLiveRouter = Router();

vocallabsLiveRouter.get(
  '/agents',
  ...orgAuth,
  readPerm,
  asyncHandler(async (req, res) => {
    const agents = await listLiveAgents(req.organizationId!);
    successResponse(res, { agents }, { meta: { requestId: getRequestId(req) } });
  })
);

vocallabsLiveRouter.get(
  '/agents/:agentId/fields',
  ...orgAuth,
  readPerm,
  asyncHandler(async (req, res) => {
    const requiredFields = await getLiveSheetAgentFields(
      req.organizationId!,
      String(req.params.agentId || '')
    );
    successResponse(res, { requiredFields }, { meta: { requestId: getRequestId(req) } });
  })
);

vocallabsLiveRouter.post(
  '/agents',
  ...orgAuth,
  writePerm,
  asyncHandler(async (req, res) => {
    const body = createLiveAgentSchema.parse(req.body ?? {});
    const agent = await createLiveAgent({
      organizationId: req.organizationId!,
      userId: req.userId!,
      agentId: body.agentId,
      name: body.name,
      requiredFields: body.requiredFields,
    });
    successResponse(res, { agent }, { statusCode: 201, meta: { requestId: getRequestId(req) } });
  })
);

vocallabsLiveRouter.patch(
  '/agents/:agentId',
  ...orgAuth,
  writePerm,
  asyncHandler(async (req, res) => {
    const raw = req.body ?? {};
    // Keep toggle-only clients working; accept full edit payload otherwise.
    if (
      typeof raw === 'object' &&
      raw &&
      'enabledForLive' in raw &&
      !('name' in raw) &&
      !('agentId' in raw) &&
      !('requiredFields' in raw)
    ) {
      const body = toggleLiveAgentSchema.parse(raw);
      const agent = await setLiveAgentEnabled({
        organizationId: req.organizationId!,
        agentId: String(req.params.agentId || ''),
        enabledForLive: body.enabledForLive,
      });
      successResponse(res, { agent }, { meta: { requestId: getRequestId(req) } });
      return;
    }

    const body = updateLiveAgentSchema.parse(raw);
    const agent = await updateLiveAgent({
      organizationId: req.organizationId!,
      agentId: String(req.params.agentId || ''),
      name: body.name,
      nextAgentId: body.agentId,
      requiredFields: body.requiredFields,
      enabledForLive: body.enabledForLive,
    });
    successResponse(res, { agent }, { meta: { requestId: getRequestId(req) } });
  })
);

vocallabsLiveRouter.delete(
  '/agents/:agentId',
  ...orgAuth,
  writePerm,
  asyncHandler(async (req, res) => {
    const result = await deleteLiveAgent({
      organizationId: req.organizationId!,
      agentId: String(req.params.agentId || ''),
    });
    successResponse(res, result, { meta: { requestId: getRequestId(req) } });
  })
);

vocallabsLiveRouter.get(
  '/sheets',
  ...orgAuth,
  readPerm,
  asyncHandler(async (req, res) => {
    const sheets = await listLiveSheets(req.organizationId!);
    successResponse(res, { sheets }, { meta: { requestId: getRequestId(req) } });
  })
);

vocallabsLiveRouter.post(
  '/sheets',
  ...orgAuth,
  writePerm,
  asyncHandler(async (req, res) => {
    const body = createLiveSheetSchema.parse(req.body ?? {});
    const sheet = await createLiveSheet({
      organizationId: req.organizationId!,
      userId: req.userId!,
      displayName: body.displayName,
      sheetUrl: body.sheetUrl,
      sheetTabName: body.sheetTabName,
      agentId: body.agentId,
      columnMapping: body.columnMapping,
    });
    const sync = await syncLiveSheet({
      organizationId: req.organizationId!,
      sheet,
      dial: true,
    }).catch((error: unknown) => ({
      sheetId: sheet.id,
      inserted: 0,
      skippedDuplicates: 0,
      skippedInvalid: 0,
      dialed: 0,
      dialFailed: 0,
      error:
        error instanceof Error
          ? error.message.replace(/\bVocallabs\b/gi, 'Huntlo').replace(/\bRylo\b/gi, 'Huntlo')
          : 'Sync failed',
    }));
    // Sync updates lastSyncedAt / lastSyncError — return the refreshed doc.
    const refreshed = (await getLiveSheet(req.organizationId!, sheet.id)) ?? sheet;
    successResponse(
      res,
      { sheet: refreshed, sync },
      { statusCode: 201, meta: { requestId: getRequestId(req) } }
    );
  })
);

vocallabsLiveRouter.patch(
  '/sheets/:sheetId',
  ...orgAuth,
  writePerm,
  asyncHandler(async (req, res) => {
    const body = updateLiveSheetSchema.parse(req.body ?? {});
    const sheet = await updateLiveSheet({
      organizationId: req.organizationId!,
      sheetId: String(req.params.sheetId || ''),
      displayName: body.displayName,
      sheetUrl: body.sheetUrl,
      sheetTabName: body.sheetTabName,
      agentId: body.agentId,
      columnMapping: body.columnMapping,
      active: body.active,
    });
    successResponse(res, { sheet }, { meta: { requestId: getRequestId(req) } });
  })
);

vocallabsLiveRouter.delete(
  '/sheets/:sheetId',
  ...orgAuth,
  writePerm,
  asyncHandler(async (req, res) => {
    const result = await deleteLiveSheet({
      organizationId: req.organizationId!,
      sheetId: String(req.params.sheetId || ''),
    });
    successResponse(res, result, { meta: { requestId: getRequestId(req) } });
  })
);

vocallabsLiveRouter.post(
  '/sheets/:sheetId/sync',
  ...orgAuth,
  writePerm,
  asyncHandler(async (req, res) => {
    const sheet = await getLiveSheet(req.organizationId!, String(req.params.sheetId || ''));
    if (!sheet) throw AppError.notFound('Live sheet not found');
    const sync = await syncLiveSheet({
      organizationId: req.organizationId!,
      sheet,
      dial: true,
    });
    successResponse(res, { sync }, { meta: { requestId: getRequestId(req) } });
  })
);

vocallabsLiveRouter.get(
  '/calls',
  ...orgAuth,
  readPerm,
  asyncHandler(async (req, res) => {
    const sheetId =
      typeof req.query.sheetId === 'string' ? req.query.sheetId : undefined;
    const outcome =
      typeof req.query.outcome === 'string' ? req.query.outcome : undefined;
    const calls = await listLiveRows({
      organizationId: req.organizationId!,
      sheetId,
      outcome,
    });
    successResponse(res, { calls }, { meta: { requestId: getRequestId(req) } });
  })
);

vocallabsLiveRouter.post(
  '/calls/:rowId/retry',
  ...orgAuth,
  writePerm,
  asyncHandler(async (req, res) => {
    const result = await retryLiveRowDial({
      organizationId: req.organizationId!,
      rowId: String(req.params.rowId || ''),
    });
    successResponse(res, result, { meta: { requestId: getRequestId(req) } });
  })
);
