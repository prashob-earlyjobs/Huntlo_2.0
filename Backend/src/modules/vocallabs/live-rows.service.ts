import mongoose from 'mongoose';

import { emitAiCallUpdated } from '../../realtime/events.js';
import { AppError } from '../../shared/errors/app-error.js';
import { phoneDigits, phonesMatch } from './live-phone.js';
import { VocallabsLiveRowModel } from './vocallabs-live-row.model.js';
import { huntloRecordingUrl } from './client-recording.js';

export type LiveCallAnswer = { key: string; value: string };
export type LiveCallMessage = { role: string; content: string; createdAt: string };

export type LiveRow = {
  id: string;
  sheetId: string;
  agentId: string;
  name: string;
  phone: string;
  email: string;
  data: Record<string, string>;
  sheetRowIndex: number | null;
  callStatus: string;
  callOutcome: string;
  callId: string;
  queueId: string;
  prospectId: string;
  callSummary: string;
  callDurationSeconds: number | null;
  callRecordingUrl: string;
  callStartedAt: string | null;
  dialSkippedReason: string;
  callAnswers: LiveCallAnswer[];
  callMessages: LiveCallMessage[];
  createdAt: string | null;
};

export type ParsedLiveSheetRow = {
  name: string;
  phone: string;
  email: string;
  data: Record<string, string>;
  sheetRowIndex: number;
};

function hexId(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && 'toHexString' in value) {
    const hex = (value as { toHexString?: () => string }).toHexString;
    if (typeof hex === 'function') return hex.call(value);
  }
  return String(value ?? '');
}

function mapToRecord(value: unknown): Record<string, string> {
  if (!value) return {};
  if (value instanceof Map) {
    return Object.fromEntries(
      [...value.entries()].map(([key, entry]) => [String(key), String(entry ?? '')])
    );
  }
  if (typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, entry]) => [
        key,
        String(entry ?? ''),
      ])
    );
  }
  return {};
}

function toLiveRow(doc: {
  _id: unknown;
  sheetId: string;
  agentId: string;
  name?: string | null;
  phone: string;
  email?: string | null;
  data?: unknown;
  sheetRowIndex?: number | null;
  callStatus?: string | null;
  callOutcome?: string | null;
  callId?: string | null;
  queueId?: string | null;
  prospectId?: string | null;
  callSummary?: string | null;
  callDurationSeconds?: number | null;
  callRecordingUrl?: string | null;
  callStartedAt?: Date | null;
  dialSkippedReason?: string | null;
  callAnswers?: LiveCallAnswer[] | null;
  callMessages?: LiveCallMessage[] | null;
  createdAt?: Date | null;
}): LiveRow {
  return {
    id: hexId(doc._id),
    sheetId: doc.sheetId,
    agentId: doc.agentId,
    name: doc.name || '',
    phone: doc.phone,
    email: doc.email || '',
    data: mapToRecord(doc.data),
    sheetRowIndex: typeof doc.sheetRowIndex === 'number' ? doc.sheetRowIndex : null,
    callStatus: doc.callStatus || '',
    callOutcome: doc.callOutcome || '',
    callId: doc.callId || '',
    queueId: doc.queueId || '',
    prospectId: doc.prospectId || '',
    callSummary: doc.callSummary || '',
    callDurationSeconds:
      typeof doc.callDurationSeconds === 'number' ? doc.callDurationSeconds : null,
    callRecordingUrl:
      doc.callId && doc.callRecordingUrl
        ? huntloRecordingUrl(doc.callId, doc.callRecordingUrl)
        : doc.callRecordingUrl || '',
    callStartedAt: doc.callStartedAt ? new Date(doc.callStartedAt).toISOString() : null,
    dialSkippedReason: doc.dialSkippedReason || '',
    callAnswers: Array.isArray(doc.callAnswers) ? doc.callAnswers : [],
    callMessages: Array.isArray(doc.callMessages) ? doc.callMessages : [],
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
  };
}

/**
 * First occurrence of each phone is dialable; later ones are duplicates (listed, not dialed).
 */
export function dedupeParsedLiveRows(rows: ParsedLiveSheetRow[]): {
  unique: ParsedLiveSheetRow[];
  duplicates: ParsedLiveSheetRow[];
  duplicateCount: number;
} {
  const seen = new Set<string>();
  const unique: ParsedLiveSheetRow[] = [];
  const duplicates: ParsedLiveSheetRow[] = [];
  for (const row of rows) {
    const key = phoneDigits(row.phone);
    if (!key) continue;
    if (seen.has(key)) {
      duplicates.push(row);
      continue;
    }
    seen.add(key);
    unique.push(row);
  }
  return { unique, duplicates, duplicateCount: duplicates.length };
}

export async function upsertLiveSheetRows(input: {
  organizationId: string;
  sheetId: string;
  agentId: string;
  rows: ParsedLiveSheetRow[];
}): Promise<{ inserted: LiveRow[]; skippedDuplicates: number }> {
  const organizationId = input.organizationId.trim();
  const sheetId = input.sheetId.trim();
  const agentId = input.agentId.trim();
  if (!organizationId || !sheetId || !agentId) {
    throw AppError.validation('Organization, sheet, and agent are required');
  }

  if (!input.rows.length) return { inserted: [], skippedDuplicates: 0 };

  const existing = await VocallabsLiveRowModel.find({ organizationId, sheetId })
    .select({ phone: 1, sheetRowIndex: 1, callStatus: 1 })
    .lean();

  const byRowIndex = new Map<number, (typeof existing)[number]>();
  const takenPhones = new Set<string>();
  for (const doc of existing) {
    const key = phoneDigits(doc.phone);
    if (key) takenPhones.add(key);
    if (typeof doc.sheetRowIndex === 'number') {
      byRowIndex.set(doc.sheetRowIndex, doc);
    }
  }

  const inserted: LiveRow[] = [];
  let skippedDuplicates = 0;

  for (const row of input.rows) {
    const key = phoneDigits(row.phone);
    if (!key) continue;

    const existingAtIndex = byRowIndex.get(row.sheetRowIndex);
    if (existingAtIndex) {
      await VocallabsLiveRowModel.updateOne(
        { _id: existingAtIndex._id },
        {
          $set: {
            agentId,
            name: row.name,
            phone: row.phone,
            email: row.email,
            data: new Map(Object.entries(row.data)),
          },
        }
      );
      continue;
    }

    const isDuplicate = takenPhones.has(key);
    if (!isDuplicate) takenPhones.add(key);
    else skippedDuplicates += 1;

    const docs = await VocallabsLiveRowModel.insertMany(
      [
        {
          organizationId,
          sheetId,
          agentId,
          name: row.name,
          phone: row.phone,
          email: row.email,
          data: new Map(Object.entries(row.data)),
          sheetRowIndex: row.sheetRowIndex,
          callStatus: isDuplicate ? 'duplicate' : '',
          dialSkippedReason: isDuplicate ? 'Duplicate phone' : '',
          callOutcome: isDuplicate ? '—' : '',
        },
      ],
      { ordered: false }
    );
    const doc = docs[0];
    if (doc) {
      const live = toLiveRow(doc);
      inserted.push(live);
      byRowIndex.set(row.sheetRowIndex, {
        _id: doc._id,
        phone: row.phone,
        sheetRowIndex: row.sheetRowIndex,
        callStatus: live.callStatus,
      } as (typeof existing)[number]);
    }
  }

  return { inserted, skippedDuplicates };
}

export async function getLiveRow(
  organizationId: string,
  rowId: string
): Promise<LiveRow | null> {
  if (!organizationId.trim() || !mongoose.isValidObjectId(rowId)) return null;
  const doc = await VocallabsLiveRowModel.findOne({
    _id: rowId,
    organizationId: organizationId.trim(),
  }).lean();
  return doc ? toLiveRow(doc) : null;
}

export async function listLiveRows(input: {
  organizationId: string;
  sheetId?: string;
  outcome?: string;
  limit?: number;
}): Promise<LiveRow[]> {
  const organizationId = input.organizationId.trim();
  if (!organizationId) return [];
  const filter: Record<string, unknown> = { organizationId };
  if (input.sheetId?.trim()) filter.sheetId = input.sheetId.trim();
  if (input.outcome?.trim() && input.outcome.trim() !== 'all') {
    filter.callOutcome = input.outcome.trim();
  }
  const limit = Math.min(Math.max(input.limit ?? 200, 1), 500);
  const docs = await VocallabsLiveRowModel.find(filter)
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
  return docs.map((doc) => toLiveRow(doc));
}

export async function listPendingDialRows(input: {
  organizationId: string;
  sheetId: string;
  limit?: number;
}): Promise<LiveRow[]> {
  const docs = await VocallabsLiveRowModel.find({
    organizationId: input.organizationId.trim(),
    sheetId: input.sheetId.trim(),
    $or: [{ callStatus: '' }, { callStatus: null }, { callStatus: { $exists: false } }],
    dialSkippedReason: { $in: ['', null] },
  })
    .sort({ createdAt: 1 })
    .limit(Math.min(Math.max(input.limit ?? 25, 1), 50))
    .lean();
  return docs.map((doc) => toLiveRow(doc));
}

export async function markLiveRowDialInitiated(input: {
  rowId: string;
  prospectId?: string;
  callId?: string;
}): Promise<LiveRow | null> {
  if (!mongoose.isValidObjectId(input.rowId)) return null;
  const doc = await VocallabsLiveRowModel.findByIdAndUpdate(
    input.rowId,
    {
      $set: {
        callStatus: 'call initiated',
        callStartedAt: new Date(),
        prospectId: (input.prospectId || '').slice(0, 80),
        callId: (input.callId || '').slice(0, 80),
        dialSkippedReason: '',
        callOutcome: '',
      },
    },
    { new: true }
  ).lean();
  if (!doc) return null;
  const row = toLiveRow(doc);
  emitAiCallUpdated({
    organizationId: doc.organizationId,
    campaignId: doc.sheetId,
    contactId: row.id,
    callStatus: row.callStatus,
  });
  return row;
}

export async function markLiveRowDialSkipped(input: {
  rowId: string;
  reason: string;
}): Promise<void> {
  if (!mongoose.isValidObjectId(input.rowId)) return;
  await VocallabsLiveRowModel.updateOne(
    { _id: input.rowId },
    {
      $set: {
        dialSkippedReason: input.reason.slice(0, 120),
        callStatus: input.reason.toLowerCase().includes('duplicate') ? 'skipped' : 'failed',
        callOutcome: input.reason.toLowerCase().includes('duplicate') ? '—' : 'No response',
      },
    }
  );
}

function deriveOutcome(
  status: string,
  answers: LiveCallAnswer[]
): string {
  const interested = answers.find((answer) =>
    /interest|outcome|disposition|result/i.test(answer.key)
  );
  if (interested?.value?.trim()) return interested.value.trim().slice(0, 80);
  const normalized = status.toLowerCase();
  if (normalized.includes('no answer') || normalized.includes('no_answer')) return 'No response';
  if (normalized.includes('busy')) return 'No response';
  if (normalized.includes('fail')) return 'No response';
  if (normalized.includes('complete') || normalized.includes('end')) return '—';
  return '—';
}

const ACTIVE_LIVE_CALL_STATUSES = new Set([
  'call initiated',
  'ringing',
  'in progress',
  'queued',
]);

export async function setLiveRowCallStatus(input: {
  phone: string;
  status: string;
  callId: string;
  queueId: string;
  organizationId?: string;
  summary?: string;
  durationSeconds?: number | null;
  recordingUrl?: string;
  answers?: LiveCallAnswer[];
  messages?: LiveCallMessage[];
  /** When false, only a row already stored with this call id is updated. */
  allowPhoneMatch?: boolean;
}): Promise<{ organizationId: string; sheetId: string; rowId: string; callStatus: string } | null> {
  const status = input.status.trim().slice(0, 40);
  const digits = phoneDigits(input.phone);
  if (!status || (digits.length < 8 && !input.callId.trim())) return null;

  const callId = input.callId.trim();
  const organizationId = input.organizationId?.trim() || '';
  let match = callId
    ? await VocallabsLiveRowModel.findOne({
        callId,
        ...(organizationId ? { organizationId } : {}),
      }).sort({ updatedAt: -1 })
    : null;

  if (!match && input.allowPhoneMatch !== false && digits.length >= 8) {
    // Phone fallback is org-scoped when known, and only touches in-flight dials
    // so a completed/failed row in another org cannot be overwritten.
    const suffix = digits.slice(-10);
    const candidates = await VocallabsLiveRowModel.find({
      ...(organizationId ? { organizationId } : {}),
      phone: { $regex: `${suffix}$` },
      callStatus: { $in: [...ACTIVE_LIVE_CALL_STATUSES] },
    })
      .sort({ callStartedAt: -1, updatedAt: -1 })
      .limit(40);
    const matches = candidates.filter((doc) => {
      if (!phonesMatch(doc.phone, input.phone)) return false;
      const existingCallId = String(doc.callId || '').trim();
      return !existingCallId || !callId || existingCallId === callId;
    });
    if (matches.length === 1) match = matches[0] ?? null;
  }
  if (!match) return null;

  const answers = (input.answers ?? []).slice(0, 40).map((answer) => ({
    key: answer.key.slice(0, 80),
    value: answer.value.slice(0, 500),
  }));
  match.callStatus = status;
  if (callId) match.callId = callId.slice(0, 80);
  if (input.queueId.trim()) match.queueId = input.queueId.trim().slice(0, 80);
  if ((input.summary || '').trim()) match.callSummary = (input.summary || '').slice(0, 8000);
  if (typeof input.durationSeconds === 'number') match.callDurationSeconds = input.durationSeconds;
  if ((input.recordingUrl || '').trim()) {
    match.callRecordingUrl = (input.recordingUrl || '').trim().slice(0, 2000);
  }
  const storedAnswers = Array.isArray(match.callAnswers)
    ? match.callAnswers.map((answer) => ({
        key: String(answer.key || ''),
        value: String(answer.value || ''),
      }))
    : [];
  match.callOutcome = deriveOutcome(status, answers.length ? answers : storedAnswers);
  if (answers.length > 0) match.set('callAnswers', answers);
  if ((input.messages ?? []).length > 0) {
    match.set(
      'callMessages',
      (input.messages ?? []).slice(0, 200).map((message) => ({
        role: message.role.slice(0, 40),
        content: message.content.slice(0, 4000),
        createdAt: message.createdAt.slice(0, 40),
      }))
    );
  }
  await match.save();

  return {
    organizationId: match.organizationId,
    sheetId: match.sheetId,
    rowId: hexId(match._id),
    callStatus: status,
  };
}
