import { Router } from 'express';

import { getRequestId } from '../../middleware/request-id.js';
import { asyncHandler } from '../../shared/http/async-handler.js';
import { successResponse } from '../../shared/http/response.js';
import { createBlogLead } from './blog-lead.service.js';
import { createBlogLeadSchema } from './blog-lead.validation.js';

/** Public blog lead capture from the article scroll popup. */
export const blogLeadRouter = Router();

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
