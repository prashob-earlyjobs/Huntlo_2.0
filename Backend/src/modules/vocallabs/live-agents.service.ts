import mongoose from 'mongoose';

import { AppError } from '../../shared/errors/app-error.js';
import { VocallabsLiveAgentModel } from './vocallabs-live-agent.model.js';

const LOCKED_REQUIRED = new Set(['name', 'phone']);

export type LiveAgent = {
  id: string;
  agentId: string;
  name: string;
  requiredFields: string[];
  enabledForLive: boolean;
  status: 'Active' | 'Inactive';
  sheetCount: number;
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

export function normalizeRequiredFields(fields: string[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of fields) {
    const key = raw.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(key);
  }
  for (const locked of LOCKED_REQUIRED) {
    if (!seen.has(locked)) out.unshift(locked);
  }
  // Keep name, phone first
  const ordered = [
    ...['name', 'phone'].filter((key) => out.includes(key)),
    ...out.filter((key) => !LOCKED_REQUIRED.has(key)),
  ];
  return ordered;
}

function toLiveAgent(
  doc: {
    _id: unknown;
    agentId: string;
    name: string;
    requiredFields?: string[] | null;
    enabledForLive?: boolean | null;
    status?: string | null;
    createdAt?: Date | null;
  },
  sheetCount = 0
): LiveAgent {
  return {
    id: hexId(doc._id),
    agentId: doc.agentId,
    name: doc.name,
    requiredFields: Array.isArray(doc.requiredFields) ? doc.requiredFields : ['name', 'phone'],
    enabledForLive: doc.enabledForLive !== false,
    status: doc.status === 'Inactive' ? 'Inactive' : 'Active',
    sheetCount,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
  };
}

export async function createLiveAgent(input: {
  organizationId: string;
  userId: string;
  agentId: string;
  name: string;
  requiredFields?: string[];
}): Promise<LiveAgent> {
  const organizationId = input.organizationId.trim();
  const userId = input.userId.trim();
  const agentId = input.agentId.trim();
  const name = input.name.trim();
  if (!organizationId) throw AppError.validation('Organization is required');
  if (!mongoose.isValidObjectId(userId)) throw AppError.validation('User id is required');
  if (!agentId) throw AppError.validation('Agent id is required');
  if (!name) throw AppError.validation('Agent name is required');

  const requiredFields = normalizeRequiredFields(input.requiredFields ?? ['name', 'phone']);
  if (!requiredFields.includes('name') || !requiredFields.includes('phone')) {
    throw AppError.validation('Name and Phone must stay required.');
  }

  try {
    const doc = await VocallabsLiveAgentModel.create({
      organizationId,
      userId,
      agentId,
      name,
      requiredFields,
      enabledForLive: true,
      status: 'Active',
    });
    return toLiveAgent(doc, 0);
  } catch (error) {
    if (
      error &&
      typeof error === 'object' &&
      'code' in error &&
      (error as { code?: number }).code === 11000
    ) {
      throw AppError.conflict('This agent id is already added for live calls.');
    }
    throw error;
  }
}

export async function listLiveAgents(organizationId: string): Promise<LiveAgent[]> {
  const orgId = organizationId.trim();
  if (!orgId) return [];
  const docs = await VocallabsLiveAgentModel.find({ organizationId: orgId })
    .sort({ createdAt: -1 })
    .lean();

  const { VocallabsLiveSheetModel } = await import('./vocallabs-live-sheet.model.js');
  const counts = await VocallabsLiveSheetModel.aggregate<{ _id: string; count: number }>([
    { $match: { organizationId: orgId, active: true } },
    { $group: { _id: '$agentId', count: { $sum: 1 } } },
  ]);
  const countByAgent = new Map(counts.map((row) => [row._id, row.count]));

  return docs.map((doc) => toLiveAgent(doc, countByAgent.get(doc.agentId) ?? 0));
}

export async function getLiveAgent(
  organizationId: string,
  agentId: string
): Promise<LiveAgent | null> {
  const doc = await VocallabsLiveAgentModel.findOne({
    organizationId: organizationId.trim(),
    agentId: agentId.trim(),
  }).lean();
  if (!doc) return null;
  return toLiveAgent(doc, 0);
}

export async function setLiveAgentEnabled(input: {
  organizationId: string;
  agentId: string;
  enabledForLive: boolean;
}): Promise<LiveAgent> {
  const doc = await VocallabsLiveAgentModel.findOneAndUpdate(
    {
      organizationId: input.organizationId.trim(),
      agentId: input.agentId.trim(),
    },
    { $set: { enabledForLive: input.enabledForLive } },
    { new: true }
  ).lean();
  if (!doc) throw AppError.notFound('Live agent not found');
  return toLiveAgent(doc, 0);
}

export async function updateLiveAgent(input: {
  organizationId: string;
  agentId: string;
  name?: string;
  nextAgentId?: string;
  requiredFields?: string[];
  enabledForLive?: boolean;
}): Promise<LiveAgent> {
  const organizationId = input.organizationId.trim();
  const agentId = input.agentId.trim();
  if (!organizationId || !agentId) throw AppError.validation('Agent id is required');

  const existing = await VocallabsLiveAgentModel.findOne({ organizationId, agentId });
  if (!existing) throw AppError.notFound('Live agent not found');

  const $set: Record<string, unknown> = {};
  if (typeof input.name === 'string') {
    const name = input.name.trim();
    if (!name) throw AppError.validation('Agent name is required');
    $set.name = name;
  }
  if (Array.isArray(input.requiredFields)) {
    const requiredFields = normalizeRequiredFields(input.requiredFields);
    if (!requiredFields.includes('name') || !requiredFields.includes('phone')) {
      throw AppError.validation('Name and Phone must stay required.');
    }
    $set.requiredFields = requiredFields;
  }
  if (typeof input.enabledForLive === 'boolean') {
    $set.enabledForLive = input.enabledForLive;
  }

  const nextAgentId = input.nextAgentId?.trim();
  if (nextAgentId && nextAgentId !== agentId) {
    const clash = await VocallabsLiveAgentModel.findOne({
      organizationId,
      agentId: nextAgentId,
    }).lean();
    if (clash) throw AppError.conflict('This agent id is already added for live calls.');
    $set.agentId = nextAgentId;
  }

  if (!Object.keys($set).length) {
    return toLiveAgent(existing, 0);
  }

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
      throw AppError.conflict('This agent id is already added for live calls.');
    }
    throw error;
  }

  if (nextAgentId && nextAgentId !== agentId) {
    const { VocallabsLiveSheetModel } = await import('./vocallabs-live-sheet.model.js');
    const { VocallabsLiveRowModel } = await import('./vocallabs-live-row.model.js');
    await Promise.all([
      VocallabsLiveSheetModel.updateMany(
        { organizationId, agentId },
        { $set: { agentId: nextAgentId } }
      ),
      VocallabsLiveRowModel.updateMany(
        { organizationId, agentId },
        { $set: { agentId: nextAgentId } }
      ),
    ]);
  }

  return toLiveAgent(existing, 0);
}

export async function deleteLiveAgent(input: {
  organizationId: string;
  agentId: string;
}): Promise<{ deleted: true; deactivatedSheets: number }> {
  const organizationId = input.organizationId.trim();
  const agentId = input.agentId.trim();
  if (!organizationId || !agentId) throw AppError.validation('Agent id is required');

  const doc = await VocallabsLiveAgentModel.findOneAndDelete({
    organizationId,
    agentId,
  }).lean();
  if (!doc) throw AppError.notFound('Live agent not found');

  const { VocallabsLiveSheetModel } = await import('./vocallabs-live-sheet.model.js');
  const sheetResult = await VocallabsLiveSheetModel.updateMany(
    { organizationId, agentId, active: true },
    { $set: { active: false } }
  );

  return {
    deleted: true,
    deactivatedSheets: sheetResult.modifiedCount ?? 0,
  };
}
