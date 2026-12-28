import { createHmac } from 'node:crypto';

import type { RyloCallLink } from '../../providers/rylo/rylo.call-lookup.js';
import { generateOpaqueToken } from '../../shared/auth/crypto.js';
import { AppError } from '../../shared/errors/app-error.js';
import { ClientWebhookDeliveryModel } from './client-webhook-delivery.model.js';
import { ClientWebhookModel } from './client-webhook.model.js';
import {
  buildCallSourceFromStored,
  findOrganizationIdForCall,
} from './client-api.service.js';
import {
  transformToHuntloPayload,
  type HuntloCallSource,
} from './client-api-transform.service.js';
import { assertPublicWebhookUrl } from './client-webhook-url.js';

const MAX_ATTEMPTS = 3;

function messagesToTranscript(
  messages: Array<{ role?: string; content?: string }> | undefined
): string {
  if (!Array.isArray(messages) || messages.length === 0) return '';
  return messages
    .map((row) => {
      const role = String(row.role || 'unknown').trim() || 'unknown';
      const content = String(row.content || '').trim();
      return content ? `${role}: ${content}` : '';
    })
    .filter(Boolean)
    .join('\n');
}

function linkToSource(link: RyloCallLink, agentId = '', endedAt?: string | null): HuntloCallSource {
  return {
    callId: link.callId,
    status: link.status,
    phone: link.phone,
    summary: link.summary,
    transcript: messagesToTranscript(link.messages),
    recordingUrl: link.recordingUrl,
    duration: link.durationSeconds,
    endedAt: endedAt || new Date().toISOString(),
    agentId,
    answers: link.answers,
  };
}

const deliveryLocks = new Map<string, Promise<void>>();

async function withDeliveryLock<T>(key: string, task: () => Promise<T>): Promise<T> {
  const previous = deliveryLocks.get(key) ?? Promise.resolve();
  let release = () => {};
  const current = new Promise<void>((resolve) => {
    release = resolve;
  });
  const chained = previous.then(() => current);
  deliveryLocks.set(key, chained);
  await previous;
  try {
    return await task();
  } finally {
    release();
    if (deliveryLocks.get(key) === chained) deliveryLocks.delete(key);
  }
}

function payloadHasMoreData(
  next: Record<string, unknown>,
  previous: Record<string, unknown> | null | undefined
): boolean {
  if (!previous) return true;
  if (JSON.stringify(next) === JSON.stringify(previous)) return false;
  const filled = (value: unknown) => !isMissing(value);
  for (const [key, value] of Object.entries(next)) {
    if (filled(value) && !filled(previous[key])) return true;
    // Same recording, older link format: not a reason to deliver the call again.
    if (isHuntloRecordingLink(previous[key])) continue;
    if (
      typeof value === 'string' &&
      typeof previous[key] === 'string' &&
      value.trim() &&
      previous[key] &&
      value !== previous[key] &&
      value.length > String(previous[key]).length &&
      key !== 'endedAt'
    ) {
      return true;
    }
    if (Array.isArray(value) && Array.isArray(previous[key]) && value.length > previous[key].length) {
      return true;
    }
  }
  if (typeof next.status === 'string' && next.status !== previous.status && filled(next.status)) {
    return true;
  }
  return false;
}

function isHuntloRecordingLink(value: unknown): boolean {
  return typeof value === 'string' && value.includes('/api/v1/public/recordings/');
}

/** Payloads saved with a Huntlo recording link are resent with the original link. */
function restoreRecordingLinks(
  payload: Record<string, unknown>,
  sourceRecordingUrl: string
): Record<string, unknown> {
  if (!sourceRecordingUrl) return payload;
  return Object.fromEntries(
    Object.entries(payload).map(([key, value]) => [
      key,
      isHuntloRecordingLink(value) ? sourceRecordingUrl : value,
    ])
  );
}

function isMissing(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  return false;
}

/** Fresh call data wins; stored values fill fields the fresh read left empty. */
export function mergeCallSources(
  fresh: HuntloCallSource | null,
  stored: HuntloCallSource | null
): HuntloCallSource | null {
  if (!fresh) return stored;
  if (!stored) return fresh;
  const merged: HuntloCallSource = { ...stored, ...fresh };
  for (const key of Object.keys(stored)) {
    if (isMissing(fresh[key]) && !isMissing(stored[key])) {
      merged[key] = stored[key];
    }
  }
  if (isMissing(fresh.callId) && stored.callId) merged.callId = stored.callId;
  return merged;
}

export async function recordSkippedDelivery(options: {
  organizationId?: string | null;
  callId?: string | null;
  reason: string;
  webhookUrl?: string;
  payload?: Record<string, unknown> | null;
}): Promise<void> {
  await ClientWebhookDeliveryModel.create({
    organizationId: String(options.organizationId || ''),
    callId: String(options.callId || ''),
    webhookUrl: options.webhookUrl || '',
    status: 'skipped',
    httpStatus: null,
    error: options.reason.slice(0, 1000),
    attemptCount: 0,
    payload: options.payload ?? null,
    deliveredAt: new Date(),
  });
}

function delay(ms: number): Promise<void> {
  if (process.env.VITEST || ms <= 0) return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function signingSecretFor(organizationId: string, current?: string | null): Promise<string> {
  if (current?.trim()) return current.trim();
  const secret = `whsec_${generateOpaqueToken(24)}`;
  await ClientWebhookModel.updateOne(
    { organizationId, $or: [{ signingSecret: '' }, { signingSecret: { $exists: false } }] },
    { $set: { signingSecret: secret } }
  );
  const saved = await ClientWebhookModel.findOne({ organizationId }).select('signingSecret').lean();
  return saved?.signingSecret || secret;
}

export function signWebhookBody(secret: string, timestamp: string, body: string): string {
  return createHmac('sha256', secret).update(`${timestamp}.${body}`).digest('hex');
}

async function deliverPayload(options: {
  organizationId: string;
  callId: string;
  webhookUrl: string;
  payload: Record<string, unknown>;
  signingSecret: string;
  deliveryId?: string;
  sourceRecordingUrl?: string;
}): Promise<{ status: 'success' | 'failed'; id: string }> {
  const { organizationId, callId, webhookUrl, payload, signingSecret } = options;
  const body = JSON.stringify(payload);
  let httpStatus: number | null = null;
  let error = '';
  let status: 'success' | 'failed' = 'failed';
  let attemptCount = 0;

  let blocked = '';
  try {
    await assertPublicWebhookUrl(webhookUrl);
  } catch (err) {
    blocked = err instanceof Error ? err.message : 'Webhook URL is not allowed';
  }

  if (blocked) {
    error = blocked;
    attemptCount = 0;
  } else {
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
      attemptCount = attempt;
      httpStatus = null;
      error = '';
      try {
        const timestamp = String(Math.floor(Date.now() / 1000));
        const signature = signWebhookBody(signingSecret, timestamp, body);
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 15_000);
        const response = await fetch(webhookUrl, {
          method: 'POST',
          redirect: 'manual',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'User-Agent': 'Huntlo-Webhooks/1.0',
            'X-Huntlo-Event': 'call.completed',
            'X-Huntlo-Timestamp': timestamp,
            'X-Huntlo-Signature': `sha256=${signature}`,
          },
          body,
          signal: controller.signal,
        });
        clearTimeout(timer);
        httpStatus = response.status;
        if (response.ok) {
          status = 'success';
          break;
        }
        if (response.status >= 300 && response.status < 400) {
          error = `Redirects are not followed (HTTP ${response.status})`;
          break;
        }
        const text = await response.text().catch(() => '');
        error = text.slice(0, 500) || `HTTP ${response.status}`;
        if (response.status >= 400 && response.status < 500 && response.status !== 408 && response.status !== 429) {
          break;
        }
      } catch (err) {
        error = err instanceof Error ? err.message.slice(0, 500) : 'Delivery failed';
      }
      if (attempt < MAX_ATTEMPTS) await delay(attempt * 1000);
    }
  }

  const fields = {
    organizationId,
    callId,
    webhookUrl,
    status,
    httpStatus,
    error,
    attemptCount,
    payload,
    deliveredAt: new Date(),
    ...(options.sourceRecordingUrl?.trim()
      ? { sourceRecordingUrl: options.sourceRecordingUrl.trim().slice(0, 2000) }
      : {}),
  };

  let id = options.deliveryId || '';
  if (options.deliveryId) {
    await ClientWebhookDeliveryModel.updateOne({ _id: options.deliveryId }, { $set: fields });
  } else {
    const created = await ClientWebhookDeliveryModel.create(fields);
    id = created._id.toHexString();
  }

  await ClientWebhookModel.updateOne(
    { organizationId },
    {
      $set: {
        lastDeliveryStatus: status,
        lastDeliveryAt: new Date(),
        lastDeliveryHttpStatus: httpStatus,
        lastDeliveryError: error,
      },
    }
  );
  return { status, id };
}

/**
 * After a calling provider post-call webhook updates local call state, forward a
 * Huntlo-branded payload to the client's configured webhook URL.
 */
export async function forwardCallResultToClient(options: {
  callId: string;
  link?: RyloCallLink | null;
  organizationId?: string | null;
  agentId?: string;
  sourceRecordingUrl?: string;
  /** Call data already read from the provider, used when no callback supplied a link. */
  source?: HuntloCallSource | null;
}): Promise<void> {
  const callId = options.callId.trim();
  if (!callId) {
    await recordSkippedDelivery({
      organizationId: options.organizationId,
      callId: '',
      reason: 'Missing call id',
    });
    return;
  }

  let organizationId = options.organizationId?.trim() || '';
  if (!organizationId) {
    organizationId = (await findOrganizationIdForCall(callId)) || '';
  }
  if (!organizationId) {
    await recordSkippedDelivery({
      callId,
      reason: 'Unknown organisation',
    });
    if (options.sourceRecordingUrl?.trim()) {
      const skipped = await ClientWebhookDeliveryModel.findOne({ callId, organizationId: '' })
        .sort({ deliveredAt: -1 })
        .select('_id');
      if (skipped) {
        await skipped.updateOne({
          $set: { sourceRecordingUrl: options.sourceRecordingUrl.trim().slice(0, 2000) },
        });
      }
    }
    return;
  }

  await withDeliveryLock(`${organizationId}:${callId}`, async () => {
    const stored = await buildCallSourceFromStored(organizationId, callId);
    const fresh = options.link
      ? linkToSource(options.link, options.agentId || '', stored?.endedAt)
      : options.source ?? null;
    const source = mergeCallSources(fresh, stored);
    if (source && !source.callId) source.callId = callId;
    if (source && !source.agentId && options.agentId) source.agentId = options.agentId;

    let payload = source
      ? await transformToHuntloPayload(source, {
          organizationId,
          agentId: source.agentId || options.agentId || '',
        })
      : null;
    const sourceRecordingUrl =
      options.sourceRecordingUrl?.trim() || source?.recordingUrl?.trim() || '';

    const previousSuccess = await ClientWebhookDeliveryModel.findOne({
      organizationId,
      callId,
      status: 'success',
    })
      .sort({ deliveredAt: -1 })
      .lean();
    const previousPayload =
      previousSuccess?.payload && typeof previousSuccess.payload === 'object'
        ? (previousSuccess.payload as Record<string, unknown>)
        : null;
    if (payload && previousPayload) {
      const mergedPayload = { ...previousPayload, ...payload };
      for (const [key, value] of Object.entries(previousPayload)) {
        if (isMissing(payload[key]) && !isMissing(value)) mergedPayload[key] = value;
      }
      payload = mergedPayload;
    }

    const webhook = await ClientWebhookModel.findOne({ organizationId }).lean();
    const rememberRecording = async () => {
      if (!sourceRecordingUrl) return;
      const latest = await ClientWebhookDeliveryModel.findOne({ organizationId, callId })
        .sort({ deliveredAt: -1 })
        .select('_id');
      if (latest) {
        await latest.updateOne({
          $set: { sourceRecordingUrl: sourceRecordingUrl.slice(0, 2000) },
        });
      }
    };

    if (!webhook) {
      await recordSkippedDelivery({
        organizationId,
        callId,
        reason: 'No webhook URL configured',
        payload,
      });
      await rememberRecording();
      return;
    }
    if (webhook.enabled === false) {
      await recordSkippedDelivery({
        organizationId,
        callId,
        webhookUrl: webhook.url || '',
        reason: 'Webhook is disabled',
        payload,
      });
      await rememberRecording();
      return;
    }
    if (!webhook.url?.trim()) {
      await recordSkippedDelivery({
        organizationId,
        callId,
        reason: 'No webhook URL configured',
        payload,
      });
      await rememberRecording();
      return;
    }
    if (!source || !payload) {
      await recordSkippedDelivery({
        organizationId,
        callId,
        webhookUrl: webhook.url,
        reason: 'Unreadable call',
      });
      await rememberRecording();
      return;
    }

    if (previousSuccess && !payloadHasMoreData(payload, previousPayload)) {
      if (sourceRecordingUrl && !previousSuccess.sourceRecordingUrl) {
        await ClientWebhookDeliveryModel.updateOne(
          { _id: previousSuccess._id },
          { $set: { sourceRecordingUrl: sourceRecordingUrl.slice(0, 2000) } }
        );
      }
      return;
    }

    await deliverPayload({
      organizationId,
      callId,
      webhookUrl: webhook.url.trim(),
      payload,
      signingSecret: await signingSecretFor(organizationId, webhook.signingSecret),
      sourceRecordingUrl,
    });
  });
}

/**
 * Replaces the payload of an existing delivery with fuller call details and
 * sends that payload to the client's webhook, updating the same delivery row.
 */
export async function updateClientWebhookDeliveryPayload(options: {
  deliveryId: string;
  organizationId: string;
  callId: string;
  source: HuntloCallSource;
  agentId?: string;
}): Promise<void> {
  const delivery = await ClientWebhookDeliveryModel.findById(options.deliveryId).lean();
  if (!delivery) return;

  const payload = await transformToHuntloPayload(options.source, {
    organizationId: options.organizationId,
    agentId: options.source.agentId || options.agentId || '',
  });
  const sourceRecordingUrl = options.source.recordingUrl?.trim() || '';
  const webhook = await ClientWebhookModel.findOne({ organizationId: options.organizationId }).lean();

  if (!webhook?.url?.trim() || webhook.enabled === false) {
    await ClientWebhookDeliveryModel.updateOne(
      { _id: options.deliveryId },
      {
        $set: {
          callId: options.callId,
          payload,
          ...(sourceRecordingUrl ? { sourceRecordingUrl: sourceRecordingUrl.slice(0, 2000) } : {}),
        },
      }
    );
    return;
  }

  await deliverPayload({
    organizationId: options.organizationId,
    callId: options.callId,
    webhookUrl: webhook.url.trim(),
    payload,
    signingSecret: await signingSecretFor(options.organizationId, webhook.signingSecret),
    deliveryId: options.deliveryId,
    sourceRecordingUrl,
  });
}

export async function resendClientWebhookDelivery(deliveryId: string) {
  const delivery = await ClientWebhookDeliveryModel.findById(deliveryId).lean().catch(() => null);
  if (!delivery) throw AppError.notFound('Delivery not found');
  if (delivery.status === 'success') {
    throw AppError.validation('Only failed or skipped deliveries can be resent');
  }
  let organizationId = String(delivery.organizationId || '').trim();
  if (!organizationId && delivery.callId) {
    organizationId = (await findOrganizationIdForCall(delivery.callId)) || '';
  }
  if (!organizationId) throw AppError.validation('This delivery has no organisation to resend to');

  const webhook = await ClientWebhookModel.findOne({ organizationId }).lean();
  if (!webhook?.url?.trim()) throw AppError.validation('No webhook URL configured');
  if (webhook.enabled === false) throw AppError.validation('Webhook is disabled');

  let payload =
    delivery.payload && typeof delivery.payload === 'object'
      ? (delivery.payload as Record<string, unknown>)
      : null;
  if (!payload && delivery.callId) {
    const stored = await buildCallSourceFromStored(organizationId, delivery.callId);
    if (stored) {
      payload = await transformToHuntloPayload(stored, {
        organizationId,
        agentId: stored.agentId,
      });
    }
  }
  if (!payload) throw AppError.validation('This delivery has no payload to resend');
  payload = restoreRecordingLinks(payload, String(delivery.sourceRecordingUrl || '').trim());

  const result = await deliverPayload({
    organizationId,
    callId: delivery.callId || '',
    webhookUrl: webhook.url.trim(),
    payload,
    signingSecret: await signingSecretFor(organizationId, webhook.signingSecret),
    deliveryId: delivery._id.toHexString(),
    sourceRecordingUrl: delivery.sourceRecordingUrl || '',
  });
  const updated = await ClientWebhookDeliveryModel.findById(result.id).lean();
  return {
    id: result.id,
    status: result.status,
    httpStatus: updated?.httpStatus ?? null,
    error: updated?.error || '',
    attemptCount: updated?.attemptCount ?? 0,
    payload,
  };
}
