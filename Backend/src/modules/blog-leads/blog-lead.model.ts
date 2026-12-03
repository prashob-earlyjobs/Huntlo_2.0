export const BLOG_LEAD_INTENTS = ['job', 'hiring', 'others'] as const;
export type BlogLeadIntent = (typeof BLOG_LEAD_INTENTS)[number];
