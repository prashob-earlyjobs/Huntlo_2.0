import { Router } from 'express';

import { getEnv } from '../../config/env.js';
import { getLogger } from '../../config/logger.js';
import { getRequestId } from '../../middleware/request-id.js';
import { AppError } from '../../shared/errors/app-error.js';
import { asyncHandler } from '../../shared/http/async-handler.js';
import { successResponse } from '../../shared/http/response.js';
import { createBlogLead } from './blog-lead.service.js';
import { createBlogLeadSchema } from './blog-lead.validation.js';

/** Public blog lead capture from the article scroll popup. */
export const blogLeadRouter = Router();

blogLeadRouter.get(
  '/countries',
  asyncHandler(async (req, res) => {
    const search = String(req.query.search ?? '').trim();
    const limitRaw = Number(req.query.limit);
    const limit = Number.isFinite(limitRaw)
      ? Math.min(50, Math.max(1, Math.floor(limitRaw)))
      : 10;

    const base = getEnv().EARLYJOBS_API_BASE_URL || 'https://portal-bd-prod.earlyjobs.ai';
    const url = new URL(`${base}/api/global/countries`);
    if (search) url.searchParams.set('search', search);
    url.searchParams.set('limit', String(limit));

    let response: Response;
    try {
      response = await fetch(url, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
    } catch (error) {
      getLogger()
        .child({ component: 'blog-leads' })
        .error({ err: error, url: url.toString() }, 'Countries upstream request failed');
      throw new AppError(502, 'COUNTRIES_UPSTREAM_ERROR', 'Unable to load countries.', {
        cause: error,
      });
    }

    const raw = (await response.json().catch(() => null)) as
      | { status?: boolean; data?: unknown; message?: string }
      | null;

    if (!response.ok || !raw || raw.status === false || !Array.isArray(raw.data)) {
      throw new AppError(
        502,
        'COUNTRIES_UPSTREAM_ERROR',
        raw?.message || 'Unable to load countries.'
      );
    }

    const countries = raw.data
      .map((row) => {
        const item = row as {
          name?: unknown;
          alpha2Code?: unknown;
          callingCodes?: unknown;
          flag?: unknown;
        };
        const name = typeof item.name === 'string' ? item.name.trim() : '';
        const alpha2Code =
          typeof item.alpha2Code === 'string' ? item.alpha2Code.trim().toUpperCase() : '';
        const callingCode = Array.isArray(item.callingCodes)
          ? String(item.callingCodes[0] || '')
              .replace(/\D/g, '')
              .trim()
          : '';
        const flag = typeof item.flag === 'string' ? item.flag : '';
        if (!name || !alpha2Code || !callingCode) return null;
        return {
          name,
          alpha2Code,
          callingCode,
          phoneCode: `+${callingCode}`,
          flag,
        };
      })
      .filter((row): row is NonNullable<typeof row> => Boolean(row))
      .slice(0, limit);

    successResponse(res, { countries }, { meta: { requestId: getRequestId(req) } });
  })
);

blogLeadRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const body = createBlogLeadSchema.parse(req.body ?? {});
    const data = await createBlogLead(body);
    successResponse(res, data, {
      statusCode: 200,
      meta: { requestId: getRequestId(req) },
    });
  })
);
