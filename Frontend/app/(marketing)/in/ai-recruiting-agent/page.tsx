import type { Metadata } from "next";
import Link from "next/link";

import { BookDemoLink } from "@/components/landing/BookDemoLink";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNav } from "@/components/landing/LandingNav";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  IN_AI_RECRUITING_AGENT_FAQS,
  IN_AI_RECRUITING_AGENT_GEO,
  IN_AI_RECRUITING_AGENT_LINKS,
  IN_AI_RECRUITING_AGENT_SEO,
  inAiRecruitingAgentMetadata,
} from "@/lib/inAiRecruitingAgent";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = inAiRecruitingAgentMetadata();

const schemaName = schemaDisplayName(IN_AI_RECRUITING_AGENT_SEO.title);

export default function InAiRecruitingAgentPage() {
  return (
    <div className="landing-page selection:bg-[#0050cb] selection:text-[#c1cfff]">
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/in/ai-recruiting-agent#webpage",
            url: "https://www.huntlo.ai/in/ai-recruiting-agent",
            name: schemaName,
            description: IN_AI_RECRUITING_AGENT_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              {
                name: schemaName,
                item: "https://www.huntlo.ai/in/ai-recruiting-agent",
              },
            ],
          }),
          faqPageJsonLd([...IN_AI_RECRUITING_AGENT_FAQS]),
        ]}
      />
      <LandingNav />
      <main>
        <section className="relative overflow-hidden border-b border-[#e8eef7] bg-[#f8fafc]">
          <div className="mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28 lg:px-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0050cb]">
              AI recruiting agent · India
            </p>
            <h1 className="mt-5 max-w-3xl text-[2rem] font-bold leading-[1.12] tracking-tight text-[#141b2b] sm:text-[2.45rem] md:text-[3rem]">
              AI recruiting agent for Indian teams.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5b6478] md:text-lg">
              Huntlo&apos;s AI recruiting agent calls, screens and follows up with candidates in
              Hindi, English and regional languages — with full transcripts and recruiters in full
              control of every hiring decision.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/ai-voice-recruiter"
                className="inline-flex items-center justify-center rounded-full bg-[#0050cb] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0050cb]/20 transition-colors hover:bg-[#003fa4]"
              >
                Explore AI Voice Recruiter
              </Link>
              <BookDemoLink className="inline-flex items-center justify-center rounded-full border border-[#c3c6d6]/50 bg-white px-6 py-3 text-sm font-semibold text-[#141b2b] transition-colors hover:border-[#0050cb]/30 hover:text-[#0050cb]">
                Book a demo
              </BookDemoLink>
            </div>
          </div>
        </section>

        <section className="border-b border-[#e8eef7] bg-white px-4 py-16 md:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#141b2b] md:text-3xl">
              Built for Indian hiring workflows
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#5b6478]">
              Run voice-first sourcing, screening and follow-ups for high-volume roles. AI agents
              handle the calls; recruiters review scores, transcripts and shortlists before anyone
              advances.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Hindi, English and regional language voice calls",
                "Role-specific screening with scores and transcripts",
                "Availability, pay and interest captured on every call",
                "Recruiter approval on shortlists and next steps",
                "Works beside your ATS and staffing workflows",
                "Full hiring workflow: screen, schedule, follow up",
              ].map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-[#e8eef7] bg-[#f8fafc] px-5 py-4 text-sm font-medium text-[#141b2b]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#f8fafc] px-4 py-16 md:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#141b2b]">Related voice pages</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {IN_AI_RECRUITING_AGENT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex rounded-full border border-[#c3c6d6]/50 bg-white px-4 py-2 text-sm font-semibold text-[#141b2b] transition-colors hover:border-[#0050cb]/30 hover:text-[#0050cb]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <LandingFooter
        aiAskPrompt={IN_AI_RECRUITING_AGENT_GEO.askPrompt}
        aiAskTopic={IN_AI_RECRUITING_AGENT_GEO.askTopic}
      />
    </div>
  );
}
