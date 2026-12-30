import mongoose from 'mongoose';

import { getRyloAiAgent, RyloRequestError } from '../../providers/rylo/index.js';
import { AppError } from '../../shared/errors/app-error.js';
import { requiredSampleColumns } from './campaign-contacts.js';
import {
  createLiveAgent,
  getLiveAgent,
  normalizeRequiredFields,
  updateLiveAgent,
  type LiveAgent,
} from './live-agents.service.js';
import {
  accountHasAgent,
  getAccountForOrganization,
  listAccountAgents,
  runInAccount,
  type VocallabsAccount,
} from './vocallabs-account.service.js';
import { VocallabsLiveSheetModel } from './vocallabs-live-sheet.model.js';

export type LiveSheetColumnMapping = {
  field: string;
  column: string;
};

export type LiveSheet = {
  id: string;
  displayName: string;
  sheetUrl: string;
  spreadsheetId: string;
  sheetTabName: string;
  agentId: string;
  columnMapping: LiveSheetColumnMapping[];
  active: boolean;
  lastSyncedAt: string | null;
  lastSyncError: string;
  createdAt: string | null;
};

function hexId(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && 'toHexString' in value) {
    const hex = (value as { toHexString?: () => string }).toHexString;
    if (typeof hex === 'function') return hex.call(value);
  }
  return String(value ?? '');
}

export function extractSpreadsheetId(sheetUrl: string): string | null {
  const trimmed = sheetUrl.trim();
  try {
    const url = new URL(trimmed);
    if (!url.hostname.includes('docs.google.com')) return null;
    const match = url.pathname.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    return match?.[1] || null;
  } catch {
    return null;
  }
}

function toLiveSheet(doc: {
  _id: unknown;
  displayName?: string | null;
  sheetUrl: string;
  spreadsheetId: string;
  sheetTabName: string;
  agentId: string;
  columnMapping?: Array<{ field?: string; column?: string }> | null;
  active?: boolean | null;
  lastSyncedAt?: Date | null;
  lastSyncError?: string | null;
  createdAt?: Date | null;
}): LiveSheet {
  return {
    id: hexId(doc._id),
    displayName: doc.displayName || '',
    sheetUrl: doc.sheetUrl,
    spreadsheetId: doc.spreadsheetId,
    sheetTabName: doc.sheetTabName,
    agentId: doc.agentId,
    columnMapping: (doc.columnMapping ?? [])
      .map((row) => ({
        field: String(row.field || '').trim(),
        column: String(row.column || '').trim(),
      }))
      .filter((row) => row.field && row.column),
    active: doc.active !== false,
    lastSyncedAt: doc.lastSyncedAt ? new Date(doc.lastSyncedAt).toISOString() : null,
    lastSyncError: doc.lastSyncError || '',
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
  };
}

type SheetAgent = { agent: LiveAgent; pending: boolean; fieldsChanged: boolean };

async function callingService<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (error instanceof RyloRequestError) {
      throw new AppError(
        error.statusCode,
        error.code,
        'Could not reach the calling service. Try again.'
      );
    }
    throw error;
  }
}

/** Name, phone and every variable the agent's script needs. */
async function agentScriptFields(account: VocallabsAccount, agentId: string): Promise<string[]> {
  const details = await runInAccount(account, () => getRyloAiAgent(agentId));
  return requiredSampleColumns({
    inputsNeeded: details.record?.inputs_needed,
    texts: [details.welcomeMessage, details.agentPrompt, details.analyticsPrompt],
  })
    .map((key) => key.slice(0, 80))
    .slice(0, 40);
}

/** Existing live agent, or an agent from the organisation's calling account. */
async function resolveSheetAgent(organizationId: string, agentId: string): Promise<SheetAgent> {
  const existing = await getLiveAgent(organizationId, agentId);
  const account = await getAccountForOrganization(organizationId);

  if (existing) {
    const scriptFields = account
      ? await callingService(async () =>
          (await accountHasAgent(account, agentId)) ? agentScriptFields(account, agentId) : []
        )
      : [];
    const requiredFields = normalizeRequiredFields([
      ...scriptFields,
      ...existing.requiredFields,
    ]).slice(0, 40);
    const fieldsChanged =
      requiredFields.length !== existing.requiredFields.length ||
      requiredFields.some((field) => !existing.requiredFields.includes(field));
    return { agent: { ...existing, requiredFields }, pending: false, fieldsChanged };
  }

  if (!account) throw AppError.validation('Add this agent for live calls first.');

  const { name, scriptFields } = await callingService(async () => {
    if (!(await accountHasAgent(account, agentId))) {
      throw AppError.validation('This agent is not in your calling account.');
    }
    const found = (await listAccountAgents(account)).find((item) => item.id === agentId);
    return {
      name: (found?.name || '').trim().slice(0, 120) || agentId,
      scriptFields: await agentScriptFields(account, agentId),
    };
  });

  return {
    pending: true,
    fieldsChanged: false,
    agent: {
      id: '',
      agentId,
      name,
      requiredFields: normalizeRequiredFields(scriptFields),
      enabledForLive: true,
      status: 'Active',
      sheetCount: 0,
      createdAt: null,
    },
  };
}

async function persistSheetAgent(
  organizationId: string,
  userId: string,
  resolved: SheetAgent
): Promise<void> {
  if (!resolved.pending) {
    if (resolved.fieldsChanged) {
      await updateLiveAgent({
        organizationId,
        agentId: resolved.agent.agentId,
        requiredFields: resolved.agent.requiredFields,
      });
    }
    return;
  }
  try {
    await createLiveAgent({
      organizationId,
      userId,
      agentId: resolved.agent.agentId,
      name: resolved.agent.name,
      requiredFields: resolved.agent.requiredFields,
    });
  } catch (error) {
    if (error instanceof AppError && error.statusCode === 409) {
      const raced = await getLiveAgent(organizationId, resolved.agent.agentId);
      if (raced) return;
    }
    throw error;
  }
}

/** Fields a live sheet must map for this agent. */
export async function getLiveSheetAgentFields(
  organizationId: string,
  agentId: string
): Promise<string[]> {
  const orgId = organizationId.trim();
  const id = agentId.trim();
  if (!orgId || !id) throw AppError.validation('Agent id is required');
  const { agent } = await resolveSheetAgent(orgId, id);
  return agent.requiredFields;
}

export async function createLiveSheet(input: {
  organizationId: string;
  userId: string;
  displayName?: string;
  sheetUrl: string;
  sheetTabName: string;
  agentId: string;
  columnMapping: LiveSheetColumnMapping[];
}): Promise<LiveSheet> {
  const organizationId = input.organizationId.trim();
  const userId = input.userId.trim();
  const sheetUrl = input.sheetUrl.trim();
  const sheetTabName = input.sheetTabName.trim();
  const agentId = input.agentId.trim();
  const displayName = (input.displayName || '').trim();

  if (!organizationId) throw AppError.validation('Organization is required');
  if (!mongoose.isValidObjectId(userId)) throw AppError.validation('User id is required');
  if (!sheetUrl) throw AppError.validation('Google Sheet URL is required');
  if (!sheetTabName) throw AppError.validation('Sheet tab name is required');
  if (!agentId) throw AppError.validation('Agent is required');

  const spreadsheetId = extractSpreadsheetId(sheetUrl);
  if (!spreadsheetId) {
    throw AppError.validation('Enter a valid Google Sheets URL.');
  }

  const resolved = await resolveSheetAgent(organizationId, agentId);
  const { agent } = resolved;
  if (!agent.enabledForLive || agent.status !== 'Active') {
    throw AppError.validation('Turn this agent on for live calls first.');
  }

  const mapping = input.columnMapping
    .map((row) => ({
      field: row.field.trim().toLowerCase(),
      column: row.column.trim(),
    }))
    .filter((row) => row.field && row.column);

  const mappedFields = new Set(mapping.map((row) => row.field));
  for (const required of agent.requiredFields) {
    if (!mappedFields.has(required)) {
      throw AppError.validation(`Map a sheet column for ${required}.`);
    }
  }
  if (!mappedFields.has('name') || !mappedFields.has('phone')) {
    throw AppError.validation('Map Name and Phone columns.');
  }

  await persistSheetAgent(organizationId, userId, resolved);

  try {
    const doc = await VocallabsLiveSheetModel.create({
      organizationId,
      userId,
      displayName,
      sheetUrl,
      spreadsheetId,
      sheetTabName,
      agentId,
      columnMapping: mapping,
      active: true,
    });
    return toLiveSheet(doc);
  } catch (error) {
    if (
      error &&
      typeof error === 'object' &&
      'code' in error &&
      (error as { code?: number }).code === 11000
    ) {
      throw AppError.conflict('This Google Sheet tab is already connected.');
    }
    throw error;
  }
}

export async function listLiveSheets(organizationId: string): Promise<LiveSheet[]> {
  const orgId = organizationId.trim();
  if (!orgId) return [];
  const docs = await VocallabsLiveSheetModel.find({ organizationId: orgId })
    .sort({ createdAt: -1 })
    .lean();
  return docs.map((doc) => toLiveSheet(doc));
}

export async function getLiveSheet(
  organizationId: string,
  sheetId: string
): Promise<LiveSheet | null> {
  if (!mongoose.isValidObjectId(sheetId)) return null;
  const doc = await VocallabsLiveSheetModel.findOne({
    _id: sheetId,
    organizationId: organizationId.trim(),
  }).lean();
  if (!doc) return null;
  return toLiveSheet(doc);
}

export async function updateLiveSheet(input: {
  organizationId: string;
  sheetId: string;
  displayName?: string;
  sheetUrl?: string;
  sheetTabName?: string;
  agentId?: string;
  columnMapping?: LiveSheetColumnMapping[];
  active?: boolean;
}): Promise<LiveSheet> {
  const organizationId = input.organizationId.trim();
  const sheetId = input.sheetId.trim();
  if (!organizationId || !mongoose.isValidObjectId(sheetId)) {
    throw AppError.validation('Sheet id is required');
  }

  const existing = await VocallabsLiveSheetModel.findOne({
    _id: sheetId,
    organizationId,
  });
  if (!existing) throw AppError.notFound('Live sheet not found');

  const $set: Record<string, unknown> = {};

  if (typeof input.displayName === 'string') {
    $set.displayName = input.displayName.trim();
  }

  if (typeof input.sheetUrl === 'string') {
    const sheetUrl = input.sheetUrl.trim();
    if (!sheetUrl) throw AppError.validation('Google Sheet URL is required');
    const spreadsheetId = extractSpreadsheetId(sheetUrl);
    if (!spreadsheetId) throw AppError.validation('Enter a valid Google Sheets URL.');
    $set.sheetUrl = sheetUrl;
    $set.spreadsheetId = spreadsheetId;
  }

  if (typeof input.sheetTabName === 'string') {
    const sheetTabName = input.sheetTabName.trim();
    if (!sheetTabName) throw AppError.validation('Sheet tab name is required');
    $set.sheetTabName = sheetTabName;
  }

  const nextAgentId =
    typeof input.agentId === 'string' ? input.agentId.trim() : existing.agentId;
  let resolved: SheetAgent | null = null;
  if (typeof input.agentId === 'string') {
    if (!nextAgentId) throw AppError.validation('Agent is required');
    resolved = await resolveSheetAgent(organizationId, nextAgentId);
    const { agent } = resolved;
    if (!agent.enabledForLive || agent.status !== 'Active') {
      throw AppError.validation('Turn this agent on for live calls first.');
    }
    $set.agentId = nextAgentId;
  }

  if (Array.isArray(input.columnMapping)) {
    const agent = resolved?.agent ?? (await getLiveAgent(organizationId, nextAgentId));
    if (!agent) throw AppError.validation('Add this agent for live calls first.');
    const mapping = input.columnMapping
      .map((row) => ({
        field: row.field.trim().toLowerCase(),
        column: row.column.trim(),
      }))
      .filter((row) => row.field && row.column);
    const mappedFields = new Set(mapping.map((row) => row.field));
    for (const required of agent.requiredFields) {
      if (!mappedFields.has(required)) {
        throw AppError.validation(`Map a sheet column for ${required}.`);
      }
    }
    if (!mappedFields.has('name') || !mappedFields.has('phone')) {
      throw AppError.validation('Map Name and Phone columns.');
    }
    $set.columnMapping = mapping;
  }

  if (typeof input.active === 'boolean') {
    $set.active = input.active;
  }

  if (!Object.keys($set).length) {
    return toLiveSheet(existing);
  }

  if (resolved && (resolved.pending || Array.isArray(input.columnMapping))) {
    await persistSheetAgent(organizationId, hexId(existing.userId), resolved);
  }

  const previousAgentId = existing.agentId;
  try {
    existing.set($set);
    await existing.save();
  } catch (error) {
    if (
      error &&
      typeof error === 'object' &&
      'code' in error &&
      (error as { code?: number }).code === 11000
    ) {
      throw AppError.conflict('This Google Sheet tab is already connected.');
    }
    throw error;
  }

  if (typeof input.agentId === 'string' && nextAgentId !== previousAgentId) {
    const { VocallabsLiveRowModel } = await import('./vocallabs-live-row.model.js');
    await VocallabsLiveRowModel.updateMany(
      { organizationId, sheetId },
      { $set: { agentId: nextAgentId } }
    );
  }

  return toLiveSheet(existing);
}

/** Disconnects a sheet. Calls already placed stay in history. */
export async function deleteLiveSheet(input: {
  organizationId: string;
  sheetId: string;
}): Promise<{ deleted: true; removedRows: number }> {
  const organizationId = input.organizationId.trim();
  const sheetId = input.sheetId.trim();
  if (!organizationId || !mongoose.isValidObjectId(sheetId)) {
    throw AppError.validation('Sheet id is required');
  }

  const doc = await VocallabsLiveSheetModel.findOneAndDelete({ _id: sheetId, organizationId });
  if (!doc) throw AppError.notFound('Live sheet not found');

  const { VocallabsLiveRowModel } = await import('./vocallabs-live-row.model.js');
  const removed = await VocallabsLiveRowModel.deleteMany({
    organizationId,
    sheetId: hexId(doc._id),
    callStatus: { $in: ['', null, 'duplicate'] },
    callId: { $in: ['', null] },
  });
  return { deleted: true, removedRows: removed.deletedCount ?? 0 };
}

export async function listActiveLiveSheets(): Promise<
  Array<LiveSheet & { organizationId: string }>
> {
  const docs = await VocallabsLiveSheetModel.find({ active: true }).lean();
  return docs.map((doc) => ({
    ...toLiveSheet(doc),
    organizationId: doc.organizationId,
  }));
}

export async function markLiveSheetSynced(input: {
  sheetId: string;
  error?: string;
}): Promise<void> {
  if (!mongoose.isValidObjectId(input.sheetId)) return;
  await VocallabsLiveSheetModel.updateOne(
    { _id: input.sheetId },
    {
      $set: {
        lastSyncedAt: new Date(),
        lastSyncError: (input.error || '').slice(0, 1000),
      },
    }
  );
}
