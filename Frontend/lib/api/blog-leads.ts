import { ApiError } from "./errors";

export type BlogLeadIntent = "job" | "hiring" | "others";

export type BlogLeadResponse = {
  ok: boolean;
  id?: string;
  origin: string;
};

export type BlogLeadCountry = {
  name: string;
  alpha2Code: string;
  callingCode: string;
  phoneCode: string;
  flag: string;
};

/**
 * EarlyJobs portal base for countries + blog-leads.
 * Browser calls same-origin `/api/earlyjobs/*` (Next rewrite) → portal-bd-prod.
 */
function earlyJobsApiPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const absolute = process.env.NEXT_PUBLIC_EARLYJOBS_API_BASE_URL?.replace(/\/$/, "");
  if (absolute) {
    return `${absolute}/api${normalized}`;
  }
  return `/api/earlyjobs${normalized}`;
}

type EarlyJobsCountryRow = {
  name?: string;
  alpha2Code?: string;
  callingCodes?: string[];
  flag?: string;
};

export async function submitBlogLead(input: {
  name: string;
  email: string;
  phoneCode: string;
  phone: string;
  slug: string;
  intent: BlogLeadIntent;
}): Promise<BlogLeadResponse> {
  const response = await fetch(earlyJobsApiPath("/public/blog-leads"), {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: input.name,
      phoneCode: input.phoneCode,
      phone: input.phone,
      email: input.email,
      slug: input.slug,
      intent: input.intent,
      origin: "huntlo",
    }),
  });

  const raw = (await response.json().catch(() => null)) as
    | { status?: string; message?: string; data?: { id?: string } }
    | null;

  if (!response.ok) {
    throw new ApiError({
      message: raw?.message || "Unable to save your details. Please try again.",
      statusCode: response.status,
      code: response.status >= 500 ? "PROVIDER_ERROR" : "VALIDATION_ERROR",
    });
  }

  return {
    ok: true,
    id: raw?.data?.id,
    origin: "huntlo",
  };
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

  const response = await fetch(
    `${earlyJobsApiPath("/global/countries")}?${query.toString()}`,
    { method: "GET", headers: { Accept: "application/json" } }
  );

  const raw = (await response.json().catch(() => null)) as
    | { status?: boolean; message?: string; data?: EarlyJobsCountryRow[] }
    | null;

  if (!response.ok || !raw || raw.status === false || !Array.isArray(raw.data)) {
    throw new ApiError({
      message: raw?.message || "Unable to load countries.",
      statusCode: response.status || 502,
      code: "PROVIDER_ERROR",
    });
  }

  return raw.data
    .map((row) => {
      const name = String(row.name || "").trim();
      const alpha2Code = String(row.alpha2Code || "")
        .trim()
        .toUpperCase();
      const callingCode = String(row.callingCodes?.[0] || "")
        .replace(/\D/g, "")
        .trim();
      const flag = String(row.flag || "");
      if (!name || !alpha2Code || !callingCode) return null;
      return {
        name,
        alpha2Code,
        callingCode,
        phoneCode: `+${callingCode}`,
        flag,
      };
    })
    .filter((row): row is BlogLeadCountry => Boolean(row))
    .slice(0, limit);
}
