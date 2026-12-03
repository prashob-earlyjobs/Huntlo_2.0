import { apiClient } from "./client";

export type BlogLeadIntent = "job" | "hiring" | "others";

export type BlogLeadResponse = {
  id: string;
  name: string;
  email: string;
  phone: string;
  blogSlug: string;
  intent: BlogLeadIntent;
  intentLabel: string;
  createdAt: string | null;
};

export async function submitBlogLead(input: {
  name: string;
  email: string;
  phone: string;
  blogSlug: string;
  intent: BlogLeadIntent;
}): Promise<BlogLeadResponse> {
  const result = await apiClient.post<BlogLeadResponse>("/public/blog-leads", input, {
    retry: false,
  });
  return result.data;
}
