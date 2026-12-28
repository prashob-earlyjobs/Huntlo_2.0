import { createHmac, timingSafeEqual } from 'node:crypto';

import { getEnv } from '../../config/env.js';
import { AgentTestCallModel } from './agent-test-call.model.js';
import { ClientWebhookDeliveryModel } from './client-webhook-delivery.model.js';
import { VocallabsCampaignContactModel } from './vocallabs-campaign-contact.model.js';
import { VocallabsLiveRowModel } from './vocallabs-live-row.model.js';

function publicApiBaseUrl(): string {
  const configured = (
    process.env.PUBLIC_API_BASE_URL ||
    process.env.API_PUBLIC_BASE_URL ||
    ''
  ).trim();
  if (configured) return configured.replace(/\/+$/, '');
  return `http://localhost:${getEnv().PORT}`;
}

export function recordingSignature(callId: string): string {
  return createHmac('sha256', getEnv().ENCRYPTION_KEY)
    .update(`recording:${callId}`)
    .digest('hex');
}

export function recordingSignatureMatches(callId: string, signature: string): boolean {
  const expected = Buffer.from(recordingSignature(callId));
  const actual = Buffer.from(signature.trim());
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function huntloRecordingUrl(callId: string, recordingUrl: string): string {
  const id = callId.trim();
  if (!id || !recordingUrl.trim()) return recordingUrl.trim();
  if (recordingUrl.includes('/api/v1/public/recordings/')) return recordingUrl;
  return `${publicApiBaseUrl()}/api/v1/public/recordings/${encodeURIComponent(id)}?sig=${recordingSignature(id)}`;
}

export async function findStoredRecordingUrl(callId: string): Promise<string> {
  const id = callId.trim();
  if (!id) return '';
  const [contact, liveRow, testCall, delivery] = await Promise.all([
    VocallabsCampaignContactModel.findOne({ callId: id }).select('callRecordingUrl').lean(),
    VocallabsLiveRowModel.findOne({ callId: id }).select('callRecordingUrl').lean(),
    AgentTestCallModel.findOne({ callId: id }).select('callRecordingUrl').lean(),
    ClientWebhookDeliveryModel.findOne({
      callId: id,
      sourceRecordingUrl: { $nin: ['', null] },
    })
      .sort({ deliveredAt: -1 })
      .select('sourceRecordingUrl')
      .lean(),
  ]);
  const candidates = [
    contact?.callRecordingUrl,
    liveRow?.callRecordingUrl,
    testCall?.callRecordingUrl,
    delivery?.sourceRecordingUrl,
  ]
    .map((value) => String(value || '').trim())
    .filter((value) => value && !value.includes('/api/v1/public/recordings/'));
  if (!candidates.length) return '';
  // Older records limited recording URLs to 500 characters. Prefer a complete copy.
  return candidates.reduce((best, value) => (value.length > best.length ? value : best));
}
