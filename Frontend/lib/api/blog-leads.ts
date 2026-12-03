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

export type BlogLeadCountry = {
  name: string;
  alpha2Code: string;
  callingCode: string;
  phoneCode: string;
  flag: string;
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

export async function fetchBlogLeadCountries(params?: {
  search?: string;
  limit?: number;
}): Promise<BlogLeadCountry[]> {
  const search = params?.search?.trim();
  const limit = params?.limit ?? 20;
  const query = new URLSearchParams();
  if (search) query.set("search", search);
  query.set("limit", String(limit));
  const result = await apiClient.get<{ countries: BlogLeadCountry[] }>(
    `/public/blog-leads/countries?${query.toString()}`,
    { retry: false }
  );
  return Array.isArray(result.data.countries) ? result.data.countries : [];
}
