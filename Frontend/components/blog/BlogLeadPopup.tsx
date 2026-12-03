"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ChevronDownIcon, XIcon } from "lucide-react";

import {
  fetchBlogLeadCountries,
  submitBlogLead,
  type BlogLeadCountry,
  type BlogLeadIntent,
} from "@/lib/api/blog-leads";
import { getApiErrorMessage } from "@/lib/api/errors";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "huntlo-blog-lead-collected";
const SCROLL_TRIGGER = 0.3;

const INTENT_OPTIONS: { value: BlogLeadIntent; label: string }[] = [
  { value: "job", label: "Looking for job" },
  { value: "hiring", label: "Looking for hiring" },
  { value: "others", label: "Others" },
];

const DEFAULT_COUNTRY: BlogLeadCountry = {
  name: "India",
  alpha2Code: "IN",
  callingCode: "91",
  phoneCode: "+91",
  flag: "🇮🇳",
};

function hasCollectedLead(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markCollected(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* ignore quota / private mode */
  }
}

function scrollProgress(): number {
  const doc = document.documentElement;
  const body = document.body;
  const scrollTop = window.scrollY || doc.scrollTop || body.scrollTop || 0;
  const scrollHeight = Math.max(doc.scrollHeight, body.scrollHeight);
  const scrollable = scrollHeight - window.innerHeight;
  if (scrollable <= 0) return 0;
  return scrollTop / scrollable;
}

function resolveBlogSlug(explicit?: string): string {
  const fromProp = String(explicit || "").trim();
  if (fromProp) return fromProp;
  if (typeof window === "undefined") return "";
  const match = window.location.pathname.match(/\/blog\/([^/?#]+)/i);
  return match?.[1] ? decodeURIComponent(match[1]).trim() : "";
}

type Props = {
  blogSlug?: string;
};

export function BlogLeadPopup({ blogSlug }: Props) {
  const [open, setOpen] = useState(false);
  const [intent, setIntent] = useState<BlogLeadIntent | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const [country, setCountry] = useState<BlogLeadCountry>(DEFAULT_COUNTRY);
  const [countries, setCountries] = useState<BlogLeadCountry[]>([DEFAULT_COUNTRY]);
  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [countriesLoading, setCountriesLoading] = useState(false);
  const countryWrapRef = useRef<HTMLDivElement | null>(null);

  const resolvedSlug = useMemo(() => resolveBlogSlug(blogSlug), [blogSlug]);

  useEffect(() => {
    if (hasCollectedLead()) return;

    let triggered = false;

    function tryOpen() {
      if (triggered || hasCollectedLead()) return;
      if (scrollProgress() < SCROLL_TRIGGER) return;
      triggered = true;
      setOpen(true);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }

    function onScroll() {
      tryOpen();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    tryOpen();
    const retryId = window.setTimeout(tryOpen, 400);

    return () => {
      window.clearTimeout(retryId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setCountriesLoading(true);
    fetchBlogLeadCountries({ search: "india", limit: 10 })
      .then((rows) => {
        if (cancelled) return;
        const next = rows.length > 0 ? rows : [DEFAULT_COUNTRY];
        setCountries(next);
        const india = next.find((row) => row.alpha2Code === "IN") || next[0];
        if (india) setCountry(india);
      })
      .catch(() => {
        if (!cancelled) setCountries([DEFAULT_COUNTRY]);
      })
      .finally(() => {
        if (!cancelled) setCountriesLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    if (!countryOpen) return;
    const query = countrySearch.trim();
    let cancelled = false;
    const timer = window.setTimeout(() => {
      setCountriesLoading(true);
      fetchBlogLeadCountries({ search: query || "india", limit: 20 })
        .then((rows) => {
          if (!cancelled) setCountries(rows.length > 0 ? rows : [DEFAULT_COUNTRY]);
        })
        .catch(() => {
          if (!cancelled) setCountries([DEFAULT_COUNTRY]);
        })
        .finally(() => {
          if (!cancelled) setCountriesLoading(false);
        });
    }, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [countryOpen, countrySearch]);

  useEffect(() => {
    if (!countryOpen) return;
    function onPointerDown(event: MouseEvent) {
      if (!countryWrapRef.current?.contains(event.target as Node)) {
        setCountryOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [countryOpen]);

  function close() {
    setOpen(false);
    setCountryOpen(false);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const slug = resolveBlogSlug(blogSlug || resolvedSlug);
    if (!slug) {
      setError("Unable to detect this blog article. Refresh and try again.");
      return;
    }
    if (!intent) {
      setError("Please select an option above.");
      return;
    }
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError("Name, phone, and email are required.");
      return;
    }
    if (!email.includes("@")) {
      setError("Enter a valid email.");
      return;
    }

    const national = phone.replace(/\D/g, "").replace(/^0+/, "");
    if (!/^\d{10}$/.test(national)) {
      setError("Enter a 10-digit phone number.");
      return;
    }

    setSubmitting(true);
    try {
      await submitBlogLead({
        name: name.trim(),
        email: email.trim(),
        phoneCode: country.phoneCode,
        phone: national,
        slug,
        intent,
      });
      markCollected();
      setDone(true);
      window.setTimeout(() => setOpen(false), 900);
    } catch (submitError) {
      setError(getApiErrorMessage(submitError, "Unable to save your details. Please try again."));
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-lead-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-[#141b2b]/45 backdrop-blur-[2px]"
        aria-label="Close dialog backdrop"
        onClick={close}
      />

      <div className="relative z-10 flex max-h-[min(100dvh-1.5rem,640px)] w-full max-w-[420px] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_64px_rgba(20,27,43,0.18)] sm:max-h-[min(100dvh-2rem,640px)]">
        <button
          type="button"
          onClick={close}
          className="absolute top-3 right-3 z-10 rounded-md p-1.5 text-[#c3c6d6] transition hover:bg-[#eaf0ff] hover:text-[#434654] sm:top-3.5 sm:right-3.5"
          aria-label="Close"
        >
          <XIcon className="size-4" />
        </button>

        <div className="overflow-y-auto overscroll-contain p-4 pt-5 sm:p-6">
          {done ? (
            <div className="py-8 text-center">
              <p className="text-base font-semibold text-[#141b2b] sm:text-lg">
                Thanks — we got your details.
              </p>
              <p className="mt-2 text-sm text-[#434654]">We&apos;ll be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-3.5 sm:space-y-4">
              <h2
                id="blog-lead-title"
                className="pr-9 text-lg font-semibold tracking-tight text-[#141b2b] sm:text-[1.35rem]"
              >
                Looking for a job, or hiring?
              </h2>

              <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:grid-cols-3">
                {INTENT_OPTIONS.map((option) => {
                  const selected = intent === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setIntent(option.value)}
                      className={cn(
                        "rounded-lg border px-3 py-2.5 text-center text-sm font-medium transition min-[380px]:py-2",
                        selected
                          ? "border-[#0050cb] bg-[#eaf0ff] text-[#0050cb]"
                          : "border-[#c3c6d6] bg-white text-[#434654] hover:border-[#0050cb]/50",
                        option.value === "others" && "min-[380px]:col-span-2 sm:col-span-1"
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <label className="block text-sm font-medium text-[#434654]">
                Name
                <input
                  className="mt-1.5 w-full rounded-xl border border-[#c3c6d6] bg-white px-3.5 py-2.5 text-base text-[#141b2b] outline-none transition placeholder:text-[#c3c6d6] focus:border-[#0050cb] focus:ring-2 focus:ring-[#0050cb]/20 sm:text-sm"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  required
                />
              </label>

              <div className="block text-sm font-medium text-[#434654]">
                Phone
                <div
                  ref={countryWrapRef}
                  className="relative mt-1.5 flex min-w-0 rounded-xl border border-[#c3c6d6] focus-within:border-[#0050cb] focus-within:ring-2 focus-within:ring-[#0050cb]/20"
                >
                  <button
                    type="button"
                    className="flex shrink-0 items-center gap-1 border-0 bg-transparent py-2.5 pr-1 pl-2.5 text-sm text-[#141b2b]"
                    aria-label="Country code"
                    aria-expanded={countryOpen}
                    onClick={() => setCountryOpen((value) => !value)}
                  >
                    <span aria-hidden>{country.flag || "🏳️"}</span>
                    <span>{country.phoneCode}</span>
                    <ChevronDownIcon className="size-3.5 text-[#98a2b3]" aria-hidden />
                  </button>
                  <span className="my-2 w-px shrink-0 bg-[#c3c6d6]/60" aria-hidden />
                  <input
                    className="min-w-0 flex-1 border-0 bg-transparent px-3 py-2.5 text-base text-[#141b2b] outline-none placeholder:text-[#c3c6d6] sm:text-sm"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="Phone number"
                    value={phone}
                    maxLength={10}
                    onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))}
                    required
                  />

                  {countryOpen ? (
                    <div className="absolute top-[calc(100%+0.35rem)] left-0 z-20 w-[min(100%,18rem)] overflow-hidden rounded-xl border border-[#c3c6d6] bg-white shadow-lg">
                      <input
                        autoFocus
                        className="w-full border-0 border-b border-[#e4e7ec] px-3 py-2 text-sm text-[#141b2b] outline-none placeholder:text-[#98a2b3]"
                        placeholder="Search country or code…"
                        value={countrySearch}
                        onChange={(event) => setCountrySearch(event.target.value)}
                      />
                      <ul className="max-h-48 overflow-y-auto py-1" role="listbox">
                        {countriesLoading ? (
                          <li className="px-3 py-2 text-sm text-[#667085]">Loading…</li>
                        ) : countries.length === 0 ? (
                          <li className="px-3 py-2 text-sm text-[#667085]">No countries found</li>
                        ) : (
                          countries.map((row) => (
                            <li key={`${row.alpha2Code}-${row.callingCode}`}>
                              <button
                                type="button"
                                className={cn(
                                  "flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-[#141b2b] hover:bg-[#eaf0ff]",
                                  row.alpha2Code === country.alpha2Code && "bg-[#eaf0ff]"
                                )}
                                onClick={() => {
                                  setCountry(row);
                                  setCountryOpen(false);
                                  setCountrySearch("");
                                }}
                              >
                                <span aria-hidden>{row.flag || "🏳️"}</span>
                                <span className="min-w-0 flex-1 truncate">{row.name}</span>
                                <span className="tabular-nums text-[#667085]">{row.phoneCode}</span>
                              </button>
                            </li>
                          ))
                        )}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>

              <label className="block text-sm font-medium text-[#434654]">
                Email
                <input
                  className="mt-1.5 w-full rounded-xl border border-[#c3c6d6] bg-white px-3.5 py-2.5 text-base text-[#141b2b] outline-none transition placeholder:text-[#c3c6d6] focus:border-[#0050cb] focus:ring-2 focus:ring-[#0050cb]/20 sm:text-sm"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </label>

              {error ? (
                <p role="alert" className="text-sm text-[#d92d20]">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#0050cb] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#003fa3] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Submitting…" : "Submit"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
