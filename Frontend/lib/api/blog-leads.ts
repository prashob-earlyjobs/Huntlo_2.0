import { apiClient } from "./client";

export type BlogLeadIntent = "job" | "hiring" | "others";

export type BlogLeadResponse = {
  ok: boolean;
  name: string;
  email: string;
  phone: string;
  blogSlug: string;
  intent: BlogLeadIntent;
  intentLabel: string;
  origin: string;
};

export async function submitBlogLead(input: {
  name: string;
  email: string;
  phoneCode: string;
  phone: string;
  slug: string;
  intent: BlogLeadIntent;
}): Promise<BlogLeadResponse> {
  const result = await apiClient.post<BlogLeadResponse>("/public/blog-leads", input, {
    retry: false,
  });
  return result.data;
}
