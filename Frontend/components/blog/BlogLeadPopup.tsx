"use client";

import { useEffect, useState, type FormEvent } from "react";
import { XIcon } from "lucide-react";

import { submitBlogLead, type BlogLeadIntent } from "@/lib/api/blog-leads";
import { getApiErrorMessage } from "@/lib/api/errors";
import {
  DEFAULT_PHONE_COUNTRY_ISO,
  PHONE_COUNTRIES,
  composeE164Mobile,
  getPhoneCountry,
} from "@/lib/phone-countries";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "huntlo-blog-lead-collected";
const SCROLL_TRIGGER = 0.3;

const INTENT_OPTIONS: { value: BlogLeadIntent; label: string }[] = [
  { value: "job", label: "Looking for job" },
  { value: "hiring", label: "Looking for hiring" },
  { value: "others", label: "Others" },
];

function flagEmoji(iso: string): string {
  return iso
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
}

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

type Props = {
  blogSlug: string;
};

export function BlogLeadPopup({ blogSlug }: Props) {
  const [open, setOpen] = useState(false);
  const [intent, setIntent] = useState<BlogLeadIntent | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryIso, setCountryIso] = useState(DEFAULT_PHONE_COUNTRY_ISO);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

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

  function close() {
    setOpen(false);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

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

    const country = getPhoneCountry(countryIso);
    const national = phone.replace(/\D/g, "").replace(/^0+/, "");
    if (national.length < 6) {
      setError("Enter a valid phone number.");
      return;
    }
    const e164 = composeE164Mobile(country.dialCode, national);
    if (e164.replace(/\D/g, "").length < 8) {
      setError("Enter a valid phone number.");
      return;
    }

    setSubmitting(true);
    try {
      await submitBlogLead({
        name: name.trim(),
        email: email.trim(),
        phoneCode: `+${country.dialCode}`,
        phone: national,
        slug: blogSlug,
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

              <label className="block text-sm font-medium text-[#434654]">
                Phone
                <div className="mt-1.5 flex min-w-0 overflow-hidden rounded-xl border border-[#c3c6d6] focus-within:border-[#0050cb] focus-within:ring-2 focus-within:ring-[#0050cb]/20">
                  <select
                    aria-label="Country code"
                    className="max-w-[7.5rem] shrink-0 border-0 bg-transparent py-2.5 pr-1 pl-2.5 text-sm text-[#141b2b] outline-none sm:max-w-none sm:pl-3"
                    value={countryIso}
                    onChange={(event) => setCountryIso(event.target.value)}
                  >
                    {PHONE_COUNTRIES.map((country) => (
                      <option key={country.iso} value={country.iso}>
                        {flagEmoji(country.iso)} +{country.dialCode}
                      </option>
                    ))}
                  </select>
                  <span className="my-2 w-px shrink-0 bg-[#c3c6d6]/60" aria-hidden />
                  <input
                    className="min-w-0 flex-1 border-0 bg-transparent px-3 py-2.5 text-base text-[#141b2b] outline-none placeholder:text-[#c3c6d6] sm:text-sm"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="Phone number"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value.replace(/\D/g, ""))}
                    required
                  />
                </div>
              </label>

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
