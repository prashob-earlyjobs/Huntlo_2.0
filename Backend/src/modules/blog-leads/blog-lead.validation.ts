import { z } from 'zod';

import { BLOG_LEAD_INTENTS } from './blog-lead.model.js';

export const createBlogLeadSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120),
  email: z.string().trim().email('Enter a valid email').max(200),
  phone: z.string().trim().min(8).max(20),
  blogSlug: z
    .string()
    .trim()
    .min(1, 'Blog slug is required')
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/i, 'Invalid blog slug'),
  intent: z.enum(BLOG_LEAD_INTENTS),
});

export type CreateBlogLeadInput = z.infer<typeof createBlogLeadSchema>;
