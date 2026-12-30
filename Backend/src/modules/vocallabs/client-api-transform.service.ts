import type { Types } from 'mongoose';

import { AppError } from '../../shared/errors/app-error.js';
import {
  ClientApiTransformModel,
  DEFAULT_CLIENT_API_FIELD_MAP,
} from './client-api-transform.model.js';

export type HuntloCallSource = {
  callId: string;
  status: string;
  phone: string;
  summary: string;
  transcript: string;
  recordingUrl: string;
  duration: number | null;
  endedAt: string | null;
  agentId: string;
  answers?: Array<{ key: string; value: string }>;
  [key: string]: unknown;
};

export type TransformScope = {
  organizationId?: string | null;
  agentId?: string | null;
};

export type ResolvedClientApiTransform = {
  organizationId: string;
  agentId: string;
  fieldMap: Record<string, string>;
  updatedAt: string | null;
  /** Which scope actually supplied the map. */
  resolvedFrom: 'agent' | 'organization' | 'global' | 'builtin';
};

function fieldMapToObject(
  fieldMap: Map<string, string> | Record<string, string> | undefined | null
): Record<string, string> {
  if (!fieldMap) return { ...DEFAULT_CLIENT_API_FIELD_MAP };
  if (fieldMap instanceof Map) {
    const out: Record<string, string> = {};
    for (const [key, value] of fieldMap.entries()) {
      if (key.trim() && value.trim()) out[key.trim()] = value.trim();
    }
    return Object.keys(out).length ? out : { ...DEFAULT_CLIENT_API_FIELD_MAP };
  }
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(fieldMap)) {
    if (key.trim() && typeof value === 'string' && value.trim()) {
      out[key.trim()] = value.trim();
    }
  }
  return Object.keys(out).length ? out : { ...DEFAULT_CLIENT_API_FIELD_MAP };
}

function cleanFieldMap(fieldMap: Record<string, string>): Record<string, string> {
  const cleaned: Record<string, string> = {};
  for (const [key, value] of Object.entries(fieldMap)) {
    const outKey = key.trim();
    const source = String(value || '').trim();
    if (!outKey || !source) continue;
    // Never leak vendor naming into client-facing keys.
    if (/vocallabs|rylo/i.test(outKey)) continue;
    cleaned[outKey] = source;
  }
  if (Object.keys(cleaned).length === 0) {
    Object.assign(cleaned, DEFAULT_CLIENT_API_FIELD_MAP);
  }
  return cleaned;
}

function normalizeOrgId(value?: string | null): string {
  return String(value || '').trim();
}

function normalizeAgentId(value?: string | null): string {
  return String(value || '').trim();
}

/** Stable unique key — works with the legacy unique index on `key`. */
export function buildTransformScopeKey(organizationId: string, agentId: string): string {
  if (!organizationId && !agentId) return 'default';
  if (organizationId && !agentId) return `org:${organizationId}`;
  return `org:${organizationId}:agent:${agentId}`;
}

function toResolved(
  doc: {
    organizationId?: string | null;
    agentId?: string | null;
    fieldMap?: Map<string, string> | Record<string, string> | null;
    updatedAt?: Date | null;
  },
  resolvedFrom: ResolvedClientApiTransform['resolvedFrom'],
  requested: { organizationId: string; agentId: string }
): ResolvedClientApiTransform {
  return {
    organizationId: requested.organizationId,
    agentId: requested.agentId,
    fieldMap: fieldMapToObject(doc.fieldMap),
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
    resolvedFrom,
  };
}

async function findScopedTransform(organizationId: string, agentId: string) {
  return ClientApiTransformModel.findOne({ organizationId, agentId }).lean();
}

async function findLegacyGlobalTransform() {
  return ClientApiTransformModel.findOne({ key: 'default' }).lean();
}

/**
 * Resolve transform with fallback:
 * agent override → org default → global → builtin defaults.
 */
export async function resolveClientApiTransform(
  scope: TransformScope = {}
): Promise<ResolvedClientApiTransform> {
  const organizationId = normalizeOrgId(scope.organizationId);
  const agentId = normalizeAgentId(scope.agentId);
  const requested = { organizationId, agentId };

  if (organizationId && agentId) {
    const agentDoc = await findScopedTransform(organizationId, agentId);
    if (agentDoc) return toResolved(agentDoc, 'agent', requested);
  }

  if (organizationId) {
    const orgDoc = await findScopedTransform(organizationId, '');
    if (orgDoc) return toResolved(orgDoc, 'organization', requested);
  }

  const globalDoc =
    (await findScopedTransform('', '')) || (await findLegacyGlobalTransform());
  if (globalDoc) return toResolved(globalDoc, 'global', requested);

  return {
    organizationId,
    agentId,
    fieldMap: { ...DEFAULT_CLIENT_API_FIELD_MAP },
    updatedAt: null,
    resolvedFrom: 'builtin',
  };
}

/** Exact-scope read (no fallback). Used by admin editor. */
export async function getClientApiTransform(
  scope: TransformScope = {}
): Promise<ResolvedClientApiTransform> {
  const organizationId = normalizeOrgId(scope.organizationId);
  const agentId = normalizeAgentId(scope.agentId);

  if (!organizationId && !agentId) {
    const globalDoc =
      (await findScopedTransform('', '')) || (await findLegacyGlobalTransform());
    if (globalDoc) {
      return toResolved(globalDoc, 'global', { organizationId: '', agentId: '' });
    }
    return {
      organizationId: '',
      agentId: '',
      fieldMap: { ...DEFAULT_CLIENT_API_FIELD_MAP },
      updatedAt: null,
      resolvedFrom: 'builtin',
    };
  }

  const doc = await findScopedTransform(organizationId, agentId);
  if (!doc) {
    return {
      organizationId,
      agentId,
      fieldMap: { ...DEFAULT_CLIENT_API_FIELD_MAP },
      updatedAt: null,
      resolvedFrom: 'builtin',
    };
  }

  return toResolved(
    doc,
    agentId ? 'agent' : 'organization',
    { organizationId, agentId }
  );
}

export async function upsertClientApiTransform(
  fieldMap: Record<string, string>,
  scope: TransformScope = {},
  updatedBy?: Types.ObjectId | string | null
): Promise<ResolvedClientApiTransform> {
  const organizationId = normalizeOrgId(scope.organizationId);
  const agentId = normalizeAgentId(scope.agentId);
  const cleaned = cleanFieldMap(fieldMap);

  // Agent-level maps require an organisation.
  if (agentId && !organizationId) {
    throw AppError.validation('organizationId is required when saving an agent transform', [
      { path: 'organizationId', message: 'organizationId is required for agent transforms' },
    ]);
  }

  const scopeKey = buildTransformScopeKey(organizationId, agentId);
  let filter: Record<string, unknown> = { key: scopeKey };

  // Migrate legacy global doc that may only have key:'default' without org/agent fields.
  if (!organizationId && !agentId) {
    const existingGlobal =
      (await findScopedTransform('', '')) || (await findLegacyGlobalTransform());
    if (existingGlobal?._id) {
      filter = { _id: existingGlobal._id };
    }
  }

  const doc = await ClientApiTransformModel.findOneAndUpdate(
    filter,
    {
      $set: {
        key: scopeKey,
        organizationId,
        agentId,
        fieldMap: cleaned,
        updatedBy: updatedBy || null,
      },
    },
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    }
  ).lean();

  return {
    organizationId,
    agentId,
    fieldMap: fieldMapToObject(doc?.fieldMap as Map<string, string> | Record<string, string>),
    updatedAt: doc?.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
    resolvedFrom: agentId ? 'agent' : organizationId ? 'organization' : 'global',
  };
}

export async function deleteClientApiTransform(
  scope: TransformScope = {}
): Promise<{ deleted: boolean; organizationId: string; agentId: string }> {
  const organizationId = normalizeOrgId(scope.organizationId);
  const agentId = normalizeAgentId(scope.agentId);
  if (agentId && !organizationId) {
    throw AppError.validation('organizationId is required when deleting an agent transform', [
      { path: 'organizationId', message: 'organizationId is required for agent transforms' },
    ]);
  }
  const scopeKey = buildTransformScopeKey(organizationId, agentId);
  const result = await ClientApiTransformModel.deleteMany(
    !organizationId && !agentId
      ? { $or: [{ key: 'default' }, { organizationId: '', agentId: '' }] }
      : { $or: [{ key: scopeKey }, { organizationId, agentId }] }
  );
  return {
    deleted: (result.deletedCount ?? 0) > 0,
    organizationId,
    agentId,
  };
}

export async function listClientApiTransforms(params?: {
  organizationId?: string;
  limit?: number;
  offset?: number;
}) {
  const limit = Math.min(Math.max(params?.limit ?? 50, 1), 200);
  const offset = Math.max(params?.offset ?? 0, 0);
  const filter: Record<string, string> = {};
  const organizationId = normalizeOrgId(params?.organizationId);
  if (organizationId) filter.organizationId = organizationId;

  const [items, total] = await Promise.all([
    ClientApiTransformModel.find(filter)
      .sort({ organizationId: 1, agentId: 1, updatedAt: -1 })
      .skip(offset)
      .limit(limit)
      .lean(),
    ClientApiTransformModel.countDocuments(filter),
  ]);

  return {
    items: items.map((doc) => {
      const orgId = String(doc.organizationId || '');
      const agentId = String(doc.agentId || '');
      const isLegacyGlobal = !orgId && !agentId && doc.key === 'default';
      return {
        id: doc._id.toHexString(),
        organizationId: orgId,
        agentId,
        fieldMap: fieldMapToObject(
          doc.fieldMap as Map<string, string> | Record<string, string>
        ),
        updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
        resolvedFrom: (agentId
          ? 'agent'
          : orgId
            ? 'organization'
            : 'global') as ResolvedClientApiTransform['resolvedFrom'],
        legacyGlobal: isLegacyGlobal,
      };
    }),
    total,
    limit,
    offset,
  };
}

const SAMPLE_CALL_SOURCE: HuntloCallSource = {
  callId: 'call_123',
  status: 'completed',
  phone: '+919876543210',
  summary: 'Candidate confirmed availability.',
  transcript: 'assistant: Hello\nuser: Hi',
  recordingUrl: 'https://example.com/recording.mp3',
  duration: 42,
  endedAt: '2026-12-22T06:30:00.000Z',
  agentId: 'agent_123',
  answers: [{ key: 'interest', value: 'Yes' }],
};

/** Example payload with the same keys the client receives for this scope. */
export async function buildClientPayloadExample(
  scope: TransformScope = {}
): Promise<Record<string, unknown>> {
  const agentId = normalizeAgentId(scope.agentId);
  return transformToHuntloPayload(
    {
      ...SAMPLE_CALL_SOURCE,
      agentId: agentId || SAMPLE_CALL_SOURCE.agentId,
    },
    { organizationId: scope.organizationId, agentId }
  );
}

/** Apply scoped field map to produce Huntlo-branded client payload. */
export async function transformToHuntloPayload(
  source: HuntloCallSource,
  scope: TransformScope = {}
): Promise<Record<string, unknown>> {
  const organizationId = normalizeOrgId(scope.organizationId);
  const agentId = normalizeAgentId(scope.agentId) || normalizeAgentId(source.agentId);
  const { fieldMap } = await resolveClientApiTransform({ organizationId, agentId });
  return applyClientApiFieldMap(source, fieldMap);
}

/** Same transform for many calls in one scope, resolving the field map once. */
export async function transformManyToHuntloPayloads(
  sources: HuntloCallSource[],
  scope: TransformScope = {}
): Promise<Array<Record<string, unknown>>> {
  if (sources.length === 0) return [];
  const { fieldMap } = await resolveClientApiTransform(scope);
  return sources.map((source) => applyClientApiFieldMap(source, fieldMap));
}

function applyClientApiFieldMap(
  source: HuntloCallSource,
  fieldMap: Record<string, string>
): Record<string, unknown> {
  const payload: Record<string, unknown> = {};
  for (const [outKey, sourcePath] of Object.entries(fieldMap)) {
    const value = readSourceValue(source, sourcePath) ?? null;
    // Send the original recording link. Scrubbing its host would break the URL,
    // including when a custom map renames the field.
    const isRecording = /recording/i.test(outKey) || /recording/i.test(sourcePath);
    payload[outKey] =
      isRecording && typeof value === 'string' ? value.trim() : scrubClientValue(value, outKey);
  }
  // Always include answers when present (useful for screening results).
  if (Array.isArray(source.answers) && source.answers.length > 0 && !('answers' in payload)) {
    payload.answers = scrubClientValue(source.answers, 'answers');
  }
  return payload;
}

const VENDOR_NAME = /vocallabs|rylo/gi;

function scrubClientValue(value: unknown, key: string): unknown {
  if (typeof value === 'string') {
    // Recording links must stay intact to remain playable.
    if (/recording/i.test(key)) return value;
    return value.replace(/vocallabs|rylo/gi, 'Huntlo');
  }
  if (Array.isArray(value)) {
    return value.map((item) => scrubClientValue(item, key));
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [childKey, childValue] of Object.entries(value as Record<string, unknown>)) {
      if (VENDOR_NAME.test(childKey)) {
        VENDOR_NAME.lastIndex = 0;
        continue;
      }
      VENDOR_NAME.lastIndex = 0;
      out[childKey] = scrubClientValue(childValue, childKey);
    }
    return out;
  }
  return value;
}

function readSourceValue(source: HuntloCallSource, path: string): unknown {
  const trimmed = path.trim();
  if (!trimmed) return undefined;
  if (trimmed in source) return source[trimmed];

  const parts = trimmed.split('.');
  let current: unknown = source;
  for (const part of parts) {
    if (!current || typeof current !== 'object' || Array.isArray(current)) return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return current;
}
