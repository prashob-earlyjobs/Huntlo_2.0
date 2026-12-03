import { z } from 'zod';

import { BLOG_LEAD_INTENTS } from './blog-lead.model.js';

/** Matches EarlyJobs blogReaderLead.controller validation. */
export const createBlogLeadSchema = z
  .object({
    name: z.string().trim().min(1, 'Name is required').max(120),
    email: z.string().trim().email('Enter a valid email').max(200),
    phoneCode: z
      .string()
      .trim()
      .regex(/^\+\d{1,4}(?: \d{1,4})?$/, 'Enter a valid country code'),
    phone: z
      .string()
      .trim()
      .regex(/^\d{10}$/, 'Enter a 10-digit phone number'),
    /** Preferred field name (EarlyJobs). */
    slug: z.string().trim().max(200).optional(),
    /** Legacy alias from earlier Huntlo clients. */
    blogSlug: z.string().trim().max(200).optional(),
    intent: z.enum(BLOG_LEAD_INTENTS),
  })
  .transform((value, ctx) => {
    const slug = (value.slug || value.blogSlug || '').trim();
    if (!slug) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Blog slug is required',
        path: ['slug'],
      });
      return z.NEVER;
    }
    return {
      name: value.name,
      email: value.email,
      phoneCode: value.phoneCode,
      phone: value.phone,
      slug,
      intent: value.intent,
    };
  });

export type CreateBlogLeadInput = z.infer<typeof createBlogLeadSchema>;
