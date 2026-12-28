import { AppError } from '../../shared/errors/app-error.js';
import { huntloRecordingUrl } from './client-recording.js';
import { VocallabsCampaignContactModel } from './vocallabs-campaign-contact.model.js';
import { VocallabsCampaignModel } from './vocallabs-campaign.model.js';

export type CampaignContactCall = {
  status: string;
  summary: string;
  durationSeconds: number | null;
  recordingUrl: string;
  answers: Array<{ key: string; value: string }>;
  messages: Array<{ role: string; content: string; createdAt: string }>;
};

export type CampaignContact = {
  id: string;
  name: string;
  phone: string;
  email: string;
  data: Record<string, string>;
  callStatus: string;
  call: CampaignContactCall | null;
  /** Set for numbers imported from the client's calling provider campaign. */
  imported?: boolean;
};

export type ParsedCampaignContact = {
  name: string;
  phone: string;
  email: string;
  data: Record<string, string>;
};

const CONTACT_LIMIT = 500;

function hexId(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && 'toHexString' in value) {
    const hex = (value as { toHexString?: () => string }).toHexString;
    if (typeof hex === 'function') return hex.call(value);
  }
  return String(value ?? '');
}

function splitCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = '';
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    if (char === '"') {
      if (quoted && line[index + 1] === '"') {
        current += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
      continue;
    }
    if (char === ',' && !quoted) {
      cells.push(current.trim());
      current = '';
      continue;
    }
    current += char;
  }
  cells.push(current.trim());
  return cells;
}

function phoneDigits(value: string): string {
  return value.replace(/\D/g, '');
}

function normalizePhone(value: string): string | null {
  let digits = phoneDigits(value);
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  if (digits.length === 10) digits = `91${digits}`;
  if (!digits.startsWith('91') || digits.length !== 12) return null;
  return `+${digits}`;
}

function columnKey(value: string): string {
  return value.trim().toLowerCase();
}

export function parseCampaignContactsCsv(
  csv: string,
  requiredColumns: string[] = ['name', 'phone']
): ParsedCampaignContact[] {
  let issueCount = 0;
  let firstIssue = '';
  const addIssue = (message: string) => {
    issueCount += 1;
    if (!firstIssue) firstIssue = message;
  };
  const finish = (): ParsedCampaignContact[] => {
    if (!issueCount) return [];
    throw AppError.validation(
      issueCount === 1 ? firstIssue : `This file has ${issueCount} problems and cannot be imported.`
    );
  };

  const lines = csv
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (!lines.length) {
    addIssue('The file is empty.');
    return finish();
  }

  const headerLine = lines[0];
  if (!headerLine) {
    addIssue('The file is empty.');
    return finish();
  }
  const headers = splitCsvLine(headerLine);
  const normalized = headers.map(columnKey);
  const required = requiredColumns.map((column) => column.trim()).filter(Boolean);
  const requiredKeys = new Set(required.map(columnKey));
  const seenHeaders = new Set<string>();

  for (const header of normalized) {
    if (!header) {
      addIssue('The header row has an empty column name.');
      continue;
    }
    if (seenHeaders.has(header)) addIssue(`Column "${header}" is listed more than once.`);
    seenHeaders.add(header);
  }

  const missing = required.filter((column) => !seenHeaders.has(columnKey(column)));
  if (missing.length) addIssue(`Missing columns: ${missing.join(', ')}.`);

  const extra = [...new Set(headers.map((header) => header.trim()).filter(Boolean))].filter(
    (header) => !requiredKeys.has(columnKey(header))
  );
  if (extra.length) addIssue(`Remove extra columns: ${extra.join(', ')}.`);

  const dataLines = lines.slice(1);
  const filledRows = dataLines.filter((line) => splitCsvLine(line).some((cell) => cell.trim()));
  if (!filledRows.length) addIssue('The file needs at least one contact.');
  if (filledRows.length > CONTACT_LIMIT) {
    addIssue(`A file can include up to ${CONTACT_LIMIT} contacts.`);
  }

  const phoneColumn = normalized.indexOf('phone');
  const seenPhones = new Map<string, number>();
  const contacts: ParsedCampaignContact[] = [];

  dataLines.forEach((line, index) => {
    const cells = splitCsvLine(line);
    if (cells.every((cell) => !cell.trim())) return;
    const rowNumber = index + 2;
    if (headers.length && cells.length > headers.length) {
      addIssue(`Row ${rowNumber} has more values than columns.`);
    }

    const missingData = required.filter((column) => {
      const columnIndex = normalized.indexOf(columnKey(column));
      if (columnIndex < 0) return false;
      return !String(cells[columnIndex] ?? '').trim();
    });
    if (missingData.length) addIssue(`Row ${rowNumber} is missing ${missingData.join(', ')}.`);

    const phoneRaw = phoneColumn >= 0 ? String(cells[phoneColumn] ?? '').trim() : '';
    const phone = phoneRaw ? normalizePhone(phoneRaw) : null;
    if (phoneRaw && !phone) {
      addIssue(`Row ${rowNumber} phone must include country code 91.`);
    } else if (phone && seenPhones.has(phone)) {
      addIssue(`Row ${rowNumber} repeats the phone number from row ${seenPhones.get(phone)}.`);
    } else if (phone) {
      seenPhones.set(phone, rowNumber);
    }

    if (issueCount || !phone) return;
    const nameIndex = normalized.indexOf('name');
    const emailIndex = normalized.indexOf('email');
    const data: Record<string, string> = {};
    for (const column of required) {
      const key = columnKey(column);
      if (key === 'name' || key === 'phone' || key === 'email') continue;
      const columnIndex = normalized.indexOf(key);
      data[column] = String(cells[columnIndex] ?? '').trim().slice(0, 500);
    }
    contacts.push({
      name: String(nameIndex >= 0 ? cells[nameIndex] ?? '' : '').trim().slice(0, 120),
      phone: phone.slice(0, 20),
      email: String(emailIndex >= 0 ? cells[emailIndex] ?? '' : '').trim().slice(0, 200),
      data,
    });
  });

  finish();
  return contacts;
}

const PROMPT_PLACEHOLDER = /\{\{\s*([A-Za-z0-9_]+)\s*\}\}/g;

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function readInputKeys(value: unknown): string[] {
  let parsed = value;
  if (typeof parsed === 'string') {
    const trimmed = parsed.trim();
    if (!trimmed) return [];
    try {
      parsed = JSON.parse(trimmed) as unknown;
    } catch {
      return [];
    }
  }
  return Object.keys(asRecord(parsed)).filter((key) => key && key !== 'contact_id');
}

function readPromptKeys(texts: Array<string | undefined>): string[] {
  const keys: string[] = [];
  for (const text of texts) {
    if (!text) continue;
    for (const match of text.matchAll(PROMPT_PLACEHOLDER)) {
      const key = match[1];
      if (key && key !== 'contact_id') keys.push(key);
    }
  }
  return keys;
}

export function requiredSampleColumns(input: {
  inputsNeeded?: unknown;
  texts: Array<string | undefined>;
}): string[] {
  const columns = ['name', 'phone'];
  const seen = new Set(['name', 'phone', 'contact_id']);
  for (const key of [...readPromptKeys(input.texts), ...readInputKeys(input.inputsNeeded)]) {
    const trimmed = key.trim();
    const normalized = trimmed.toLowerCase();
    if (!trimmed || seen.has(normalized)) continue;
    seen.add(normalized);
    columns.push(trimmed);
  }
  return columns;
}

function csvCell(value: string): string {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export function buildSampleContactsCsv(columns: string[] = ['name', 'phone']): string {
  const headers = columns.length ? columns : ['name', 'phone'];
  const example = headers.map((column) => {
    const key = column.toLowerCase();
    if (key === 'name') return 'Ada Lovelace';
    if (key === 'phone') return '+919876543210';
    return '';
  });
  return `${headers.map(csvCell).join(',')}\n${example.map(csvCell).join(',')}\n`;
}

export function contactsFromCsvFile(
  buffer: Buffer,
  filename: string,
  requiredColumns: string[]
): ParsedCampaignContact[] {
  const extension = filename.toLowerCase().split('.').pop() || '';
  if (extension !== 'csv') {
    throw AppError.validation('Upload a CSV file.');
  }
  return parseCampaignContactsCsv(buffer.toString('utf8'), requiredColumns);
}

function readStoredData(value: unknown): Record<string, string> {
  if (!value) return {};
  const entries =
    value instanceof Map
      ? [...value.entries()]
      : Object.entries(asRecord(value));
  return Object.fromEntries(entries.map(([key, entry]) => [String(key), String(entry ?? '')]));
}

async function requireCampaign(organizationId: string, campaignId: string): Promise<void> {
  const campaign = await VocallabsCampaignModel.exists({
    organizationId: organizationId.trim(),
    campaignId: campaignId.trim(),
  });
  if (!campaign) throw AppError.notFound('Campaign not found');
}

export type CampaignContactPage = {
  items: CampaignContact[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

function mapCampaignContact(doc: {
  _id: unknown;
  name?: string | null;
  phone: string;
  email?: string | null;
  data?: unknown;
  source?: string | null;
  callStatus?: string | null;
  callId?: string | null;
  callSummary?: string | null;
  callDurationSeconds?: number | null;
  callRecordingUrl?: string | null;
  callAnswers?: Array<{ key?: string | null; value?: string | null }> | null;
  callMessages?: Array<{
    role?: string | null;
    content?: string | null;
    createdAt?: string | null;
  }> | null;
}): CampaignContact {
  const answers = (doc.callAnswers ?? []).map((answer) => ({
    key: answer.key || '',
    value: answer.value || '',
  }));
  const messages = (doc.callMessages ?? []).map((message) => ({
    role: message.role || '',
    content: message.content || '',
    createdAt: message.createdAt || '',
  }));
  const hasCall = Boolean(doc.callId || doc.callStatus || doc.callSummary || messages.length);
  return {
    id: hexId(doc._id),
    name: doc.name || '',
    phone: doc.phone,
    email: doc.email || '',
    data: readStoredData(doc.data),
    callStatus: doc.callStatus || '',
    ...(doc.source === 'account' ? { imported: true } : {}),
    call: hasCall
      ? {
          status: doc.callStatus || '',
          summary: doc.callSummary || '',
          durationSeconds: typeof doc.callDurationSeconds === 'number' ? doc.callDurationSeconds : null,
          recordingUrl:
            doc.callId && doc.callRecordingUrl
              ? huntloRecordingUrl(doc.callId, doc.callRecordingUrl)
              : doc.callRecordingUrl || '',
          answers,
          messages,
        }
      : null,
  };
}

export async function listCampaignContacts(
  organizationId: string,
  campaignId: string,
  options?: { page?: number; limit?: number }
): Promise<CampaignContactPage> {
  await requireCampaign(organizationId, campaignId);
  const filter = {
    organizationId: organizationId.trim(),
    campaignId: campaignId.trim(),
  };
  const total = await VocallabsCampaignContactModel.countDocuments(filter);
  const paginate = options?.page != null || options?.limit != null;
  const limit = paginate
    ? Math.min(100, Math.max(1, Math.trunc(options?.limit ?? 25)))
    : Math.max(total, 1);
  const totalPages = Math.max(1, Math.ceil(total / limit) || 1);
  const page = paginate
    ? Math.min(totalPages, Math.max(1, Math.trunc(options?.page ?? 1)))
    : 1;
  const skip = paginate ? (page - 1) * limit : 0;
  const query = VocallabsCampaignContactModel.find(filter).sort({ createdAt: -1 });
  if (paginate) query.skip(skip).limit(limit);
  const docs = await query.lean();
  return {
    items: docs.map(mapCampaignContact),
    total,
    page,
    limit: paginate ? limit : total,
    totalPages: paginate ? totalPages : 1,
  };
}

/** Whether the campaign has contacts added in Huntlo. Imported numbers cannot be launched. */
export async function hasLaunchableContacts(
  organizationId: string,
  campaignId: string
): Promise<boolean> {
  const found = await VocallabsCampaignContactModel.exists({
    organizationId: organizationId.trim(),
    campaignId: campaignId.trim(),
    source: { $ne: 'account' },
  });
  return Boolean(found);
}

export async function markCampaignContactsCallInitiated(
  organizationId: string,
  campaignId: string
): Promise<void> {
  const orgId = organizationId.trim();
  const id = campaignId.trim();
  if (!orgId || !id) return;
  await VocallabsCampaignContactModel.updateMany(
    {
      organizationId: orgId,
      campaignId: id,
      $or: [{ callStatus: '' }, { callStatus: null }, { callStatus: { $exists: false } }],
    },
    { $set: { callStatus: 'call initiated' } }
  );
}

export type CampaignContactCallUpdate = {
  organizationId: string;
  campaignId: string;
  contactId: string;
  callStatus: string;
};

const ACTIVE_CAMPAIGN_CALL_STATUSES = [
  'call initiated',
  'initiated',
  'queued',
  'ringing',
  'in progress',
  'in-progress',
  'ongoing',
  'answered',
];

function phonesMatchDigits(storedPhone: string, incomingDigits: string): boolean {
  const stored = phoneDigits(storedPhone);
  if (!stored || !incomingDigits) return false;
  return stored === incomingDigits || stored.endsWith(incomingDigits) || incomingDigits.endsWith(stored);
}

export async function setCampaignContactCallStatus(input: {
  campaignId: string;
  phone: string;
  status: string;
  callId: string;
  queueId: string;
  organizationId?: string;
  summary?: string;
  durationSeconds?: number | null;
  recordingUrl?: string;
  answers?: Array<{ key: string; value: string }>;
  messages?: Array<{ role: string; content: string; createdAt: string }>;
  /** When false, only a contact already stored with this call id is updated. */
  allowPhoneMatch?: boolean;
}): Promise<CampaignContactCallUpdate | null> {
  const campaignId = input.campaignId.trim();
  const organizationId = input.organizationId?.trim() || '';
  const status = input.status.trim().slice(0, 40);
  const callId = input.callId.trim();
  const digits = phoneDigits(input.phone);
  if (!status || (!campaignId && !organizationId && !callId && digits.length < 8)) return null;

  // The provider campaign id can differ from the id stored on the contact,
  // so a call-id match does not require the two campaign ids to be equal.
  let match = callId
    ? await VocallabsCampaignContactModel.findOne({
        callId,
        ...(organizationId ? { organizationId } : {}),
      })
    : null;

  const phoneMatchAllowed = input.allowPhoneMatch !== false;

  if (!match && phoneMatchAllowed && campaignId && digits.length >= 8) {
    const docs = await VocallabsCampaignContactModel.find({
      campaignId,
      ...(organizationId ? { organizationId } : {}),
    });
    const matches = docs.filter(
      (doc) =>
        phonesMatchDigits(doc.phone, digits) &&
        (!doc.callId || !callId || doc.callId === callId)
    );
    // Only update when the phone identifies exactly one contact.
    if (matches.length === 1) match = matches[0] ?? null;
  }

  if (!match && phoneMatchAllowed && digits.length >= 8) {
    const suffix = digits.slice(-10);
    const candidates = await VocallabsCampaignContactModel.find({
      ...(organizationId ? { organizationId } : {}),
      phone: { $regex: `${suffix}$` },
      callStatus: { $in: ACTIVE_CAMPAIGN_CALL_STATUSES },
    })
      .sort({ updatedAt: -1 })
      .limit(40);
    const matches = candidates.filter(
      (doc) =>
        phonesMatchDigits(doc.phone, digits) &&
        (!doc.callId || !callId || doc.callId === callId)
    );
    if (matches.length === 1) match = matches[0] ?? null;
  }

  // A single active contact is used only when the callback has no phone to
  // compare, and only when that contact has no different call id.
  if (!match && phoneMatchAllowed && campaignId && digits.length < 8) {
    const initiated = await VocallabsCampaignContactModel.find({
      campaignId,
      ...(organizationId ? { organizationId } : {}),
      callStatus: { $in: ACTIVE_CAMPAIGN_CALL_STATUSES },
    })
      .sort({ updatedAt: -1 })
      .limit(3);
    const only = initiated.length === 1 ? initiated[0] : null;
    if (only && (!only.callId || !callId || only.callId === callId)) match = only;
  }
  if (!match) return null;

  match.callStatus = status;
  // A number imported before it was called is not history once its first call arrives.
  if (callId && !match.callId) match.historical = false;
  if (callId) match.callId = callId.slice(0, 80);
  if (input.queueId.trim()) match.queueId = input.queueId.trim().slice(0, 80);
  if ((input.summary || '').trim()) match.callSummary = (input.summary || '').slice(0, 8000);
  if (typeof input.durationSeconds === 'number') match.callDurationSeconds = input.durationSeconds;
  if ((input.recordingUrl || '').trim()) {
    match.callRecordingUrl = (input.recordingUrl || '').trim().slice(0, 2000);
  }
  if ((input.answers ?? []).length > 0) {
    match.set(
      'callAnswers',
      (input.answers ?? []).slice(0, 40).map((answer) => ({
        key: answer.key.slice(0, 80),
        value: answer.value.slice(0, 500),
      }))
    );
  }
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
    campaignId: match.campaignId || campaignId,
    contactId: hexId(match._id),
    callStatus: status,
  };
}

async function saveCampaignContacts(
  organizationId: string,
  campaignId: string,
  contacts: ParsedCampaignContact[]
): Promise<CampaignContact[]> {
  if (!contacts.length) {
    throw AppError.validation('The file needs at least one phone number.');
  }
  await VocallabsCampaignContactModel.bulkWrite(
    contacts.map((contact) => ({
      updateOne: {
        filter: { organizationId, campaignId, phone: contact.phone },
        update: {
          $set: {
            name: contact.name,
            email: contact.email,
            data: new Map(Object.entries(contact.data)),
            // Uploading an imported number makes it a Huntlo contact to be launched.
            source: '',
            historical: false,
          },
          $setOnInsert: { organizationId, campaignId, phone: contact.phone },
        },
        upsert: true,
      },
    }))
  );
  const page = await listCampaignContacts(organizationId, campaignId);
  return page.items;
}

export async function addCampaignContactsFromCsv(input: {
  organizationId: string;
  campaignId: string;
  csv: string;
  columns: string[];
}): Promise<CampaignContact[]> {
  const organizationId = input.organizationId.trim();
  const campaignId = input.campaignId.trim();
  await requireCampaign(organizationId, campaignId);
  return saveCampaignContacts(
    organizationId,
    campaignId,
    parseCampaignContactsCsv(input.csv, input.columns)
  );
}

export async function addCampaignContactsFromFile(input: {
  organizationId: string;
  campaignId: string;
  filename: string;
  buffer: Buffer;
  columns: string[];
}): Promise<CampaignContact[]> {
  const organizationId = input.organizationId.trim();
  const campaignId = input.campaignId.trim();
  await requireCampaign(organizationId, campaignId);
  const contacts = contactsFromCsvFile(input.buffer, input.filename, input.columns);
  return saveCampaignContacts(organizationId, campaignId, contacts);
}
