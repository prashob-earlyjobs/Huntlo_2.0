import mongoose from 'mongoose';

import { AppError } from '../../shared/errors/app-error.js';
import { getLiveAgent } from './live-agents.service.js';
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

  const agent = await getLiveAgent(organizationId, agentId);
  if (!agent) throw AppError.validation('Add this agent for live calls first.');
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
  if (typeof input.agentId === 'string') {
    if (!nextAgentId) throw AppError.validation('Agent is required');
    const agent = await getLiveAgent(organizationId, nextAgentId);
    if (!agent) throw AppError.validation('Add this agent for live calls first.');
    if (!agent.enabledForLive || agent.status !== 'Active') {
      throw AppError.validation('Turn this agent on for live calls first.');
    }
    $set.agentId = nextAgentId;
  }

  if (Array.isArray(input.columnMapping)) {
    const agent = await getLiveAgent(organizationId, nextAgentId);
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
