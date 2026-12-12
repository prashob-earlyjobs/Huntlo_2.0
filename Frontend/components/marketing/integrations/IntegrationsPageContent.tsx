"use client";

import Link from "next/link";

import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNav } from "@/components/landing/LandingNav";

import { FinalCTA } from "./FinalCTA";
import { HeroSection } from "./HeroSection";
import { IntegrationsGrid } from "./IntegrationsGrid";
import { ValueSection } from "./ValueSection";

const VOICE_LINKS = [
  {
    href: "/ai-voice-recruiter",
    title: "AI Voice Recruiter",
    body: "Hindi, English and regional language phone screens that sync with your stack.",
  },
  {
    href: "/platform/voice-ai",
    title: "Voice AI Infrastructure",
    body: "Telephony, transcripts and recruiter controls for hiring calls.",
  },
  {
    href: "/capabilities/ai-voice-interviews",
    title: "AI Voice Interviews",
    body: "Structured voice screens connected to ATS outcomes.",
  },
] as const;

export function IntegrationsPageContent() {
  return (
    <div className="landing-page min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <LandingNav />
      <main className="overflow-hidden">
        <HeroSection />
        <IntegrationsGrid />
        <ValueSection />
        <section className="px-6 pb-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Connected voice capabilities
            </h2>
            <p className="mt-3 max-w-2xl text-slate-500">
              Integrations keep AI voice calls, transcripts and outcomes where recruiters already work.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {VOICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex h-full flex-col rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:border-blue-200 hover:bg-white"
                  >
                    <span className="font-semibold text-slate-900">{link.title}</span>
                    <span className="mt-2 text-sm leading-relaxed text-slate-500">{link.body}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <FinalCTA />
      </main>
      <LandingFooter />
    </div>
  );
}
