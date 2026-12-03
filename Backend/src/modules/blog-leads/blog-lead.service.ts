import { getEnv } from '../../config/env.js';
import { getLogger } from '../../config/logger.js';
import { AppError } from '../../shared/errors/app-error.js';
import type { BlogLeadIntent } from './blog-lead.model.js';
import type { CreateBlogLeadInput } from './blog-lead.validation.js';

const INTENT_LABELS: Record<BlogLeadIntent, string> = {
  job: 'Job',
  hiring: 'Hiring',
  others: 'Others',
};

const BLOG_LEAD_ORIGIN = 'huntlo';

function log() {
  return getLogger().child({ component: 'blog-leads' });
}

/**
 * Forward lead to EarlyJobs portal. Does not store on Huntlo.
 * Payload matches: POST /api/public/blog-leads
 */
/** EarlyJobs portal base for blog lead submit (same as countries). */
function earlyJobsPortalBase(): string {
  return getEnv().EARLYJOBS_API_BASE_URL || 'https://portal-bd-prod.earlyjobs.ai';
}

export async function createBlogLead(input: CreateBlogLeadInput) {
  const url = `${earlyJobsPortalBase()}/api/public/blog-leads`;
  const payload = {
    name: input.name.trim(),
    phoneCode: input.phoneCode.trim(),
    phone: input.phone.trim(),
    email: input.email.trim().toLowerCase(),
    slug: input.slug.trim().toLowerCase(),
    intent: input.intent,
    origin: BLOG_LEAD_ORIGIN,
  };

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    log().error({ err: error, url }, 'Blog lead upstream request failed');
    throw new AppError(502, 'BLOG_LEADS_UPSTREAM_ERROR', 'Unable to save your details. Please try again.', {
      cause: error,
    });
  }

  const rawText = await response.text().catch(() => '');
  let upstream: unknown = null;
  if (rawText) {
    try {
      upstream = JSON.parse(rawText);
    } catch {
      upstream = rawText;
    }
  }

  if (!response.ok) {
    const message =
      typeof upstream === 'object' &&
      upstream &&
      'message' in upstream &&
      typeof (upstream as { message?: unknown }).message === 'string'
        ? (upstream as { message: string }).message
        : 'Unable to save your details. Please try again.';
    log().warn(
      { status: response.status, url, body: upstream },
      'Blog lead upstream rejected request'
    );
    throw new AppError(
      response.status >= 400 && response.status < 500 ? response.status : 502,
      'BLOG_LEADS_UPSTREAM_ERROR',
      message,
      { meta: { status: response.status } }
    );
  }

  return {
    ok: true as const,
    name: payload.name,
    email: payload.email,
    phone: `${payload.phoneCode} ${payload.phone}`,
    blogSlug: payload.slug,
    intent: payload.intent,
    intentLabel: INTENT_LABELS[payload.intent],
    origin: payload.origin,
  };
}
