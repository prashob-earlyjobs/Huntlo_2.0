import { z } from 'zod';

import { BLOG_LEAD_INTENTS } from './blog-lead.model.js';

export const createBlogLeadSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120),
  email: z.string().trim().email('Enter a valid email').max(200),
  phoneCode: z
    .string()
    .trim()
    .regex(/^\+\d{1,4}$/, 'Enter a valid country code'),
  phone: z
    .string()
    .trim()
    .min(6, 'Enter a valid phone number')
    .max(15)
    .regex(/^\d+$/, 'Phone must be digits only'),
  slug: z
    .string()
    .trim()
    .min(1, 'Blog slug is required')
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/i, 'Invalid blog slug'),
  intent: z.enum(BLOG_LEAD_INTENTS),
});

export type CreateBlogLeadInput = z.infer<typeof createBlogLeadSchema>;
