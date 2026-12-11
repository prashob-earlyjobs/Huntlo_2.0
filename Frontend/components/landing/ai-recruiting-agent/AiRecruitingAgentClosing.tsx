import Link from "next/link";

import { BookDemoLink } from "@/components/landing/BookDemoLink";
import { MaterialIcon } from "@/components/landing/MaterialIcon";
import {
  AI_RECRUITING_AGENT_FAQS,
  ENTERPRISE_BUILT_FOR,
  ENTERPRISE_SUPPORTS,
  FUTURE_NOT,
  FUTURE_YES,
  INFRA_NOT,
  INFRA_YES,
} from "@/lib/aiRecruitingAgent";

import { ghostCtaClass, primaryCtaClass, secondaryCtaClass } from "./ctaClasses";

export function AiRecruitingAgentEnterprise() {
  return (
    <section className="bg-[#070d1a] px-4 py-20 text-white md:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8eb0ff]">
            Built for hiring teams
          </p>
          <h2 className="mt-4 text-[1.75rem] font-bold leading-tight tracking-tight md:text-[2.5rem]">
            Built for teams that screen at volume.
          </h2>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#8eb0ff]">
              Built for
            </h3>
            <ul className="mt-4 space-y-2">
              {ENTERPRISE_BUILT_FOR.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/85 transition-colors hover:border-[#0050cb]/40"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#8eb0ff]">
              What recruiters get
            </h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {ENTERPRISE_SUPPORTS.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/75"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link
                href="/security"
                className="text-sm font-semibold text-[#8eb0ff] underline-offset-4 hover:underline"
              >
                Security practices
              </Link>
              <Link
                href="/agentic-hiring"
                className="text-sm font-semibold text-[#8eb0ff] underline-offset-4 hover:underline"
              >
                Human + AI Hiring
              </Link>
              <Link
                href="/ai-hiring-infrastructure"
                className="text-sm font-semibold text-[#8eb0ff] underline-offset-4 hover:underline"
              >
                AI Hiring Infrastructure
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AiRecruitingAgentInfrastructure() {
  return (
    <section className="bg-[#f1f3ff] px-4 py-20 md:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0050cb]">
            What changes
          </p>
          <h2 className="mt-4 text-[1.75rem] font-bold leading-tight tracking-tight text-[#141b2b] md:text-[2.5rem]">
            First contact becomes a voice workflow.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#434654] md:text-lg">
            The agent calls, screens, books and follows up. Recruiters review the handoff.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#c3c6d6]/35 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#434654]">
              Leaves behind
            </h3>
            <ul className="mt-4 space-y-2">
              {INFRA_NOT.map((item) => (
                <li
                  key={item}
                  className="text-sm text-[#434654] line-through decoration-[#c3c6d6]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#0050cb]/25 bg-[#0050cb]/8 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0050cb]">
              Puts in place
            </h3>
            <ul className="mt-4 space-y-2">
              {INFRA_YES.map((item) => (
                <li key={item} className="text-sm font-semibold text-[#141b2b]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AiRecruitingAgentFuture() {
  return (
    <section className="border-b border-[#c3c6d6]/30 bg-white px-4 py-20 md:px-8 md:py-28 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0050cb]">
            Recruiter time
          </p>
          <h2 className="mt-4 text-[1.75rem] font-bold leading-tight tracking-tight text-[#141b2b] md:text-[2.5rem]">
            Recruiters stop placing every first call.
            <span className="mt-2 block text-[#0050cb]">They review qualified candidates.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#434654] md:text-lg">
            The AI recruiting agent handles the repetitive voice work that sits between an
            application and a recruiter conversation.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#c3c6d6]/35 bg-[#f7f8fc] p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#434654]">
              No longer required for every applicant
            </h3>
            <ul className="mt-4 space-y-2">
              {FUTURE_NOT.map((item) => (
                <li
                  key={item}
                  className="text-sm text-[#434654] line-through decoration-[#c3c6d6]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#0050cb]/25 bg-[#0050cb]/8 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#0050cb]">
              What the agent covers
            </h3>
            <ul className="mt-4 space-y-2">
              {FUTURE_YES.map((item) => (
                <li key={item} className="text-sm font-semibold text-[#141b2b]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 text-xl font-semibold text-[#141b2b] md:text-2xl">
          Qualified candidates, with transcripts, ready for recruiter review.
        </p>
      </div>
    </section>
  );
}

export function AiRecruitingAgentFaq() {
  return (
    <section className="bg-[#f7f8fc] px-4 py-20 md:px-8 md:py-28 lg:px-12" id="faqs">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0050cb]">FAQ</p>
        <h2 className="mt-4 text-[1.75rem] font-bold leading-tight tracking-tight text-[#141b2b] md:text-[2.5rem]">
          Questions about the AI recruiting agent
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#434654] md:text-lg">
          Clear answers for teams evaluating an AI recruiting agent that calls, screens, books
          interviews and follows up.
        </p>

        <div className="mt-10 space-y-3">
          {AI_RECRUITING_AGENT_FAQS.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-[#c3c6d6]/30 bg-white p-5 open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold text-[#141b2b] marker:content-none [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <MaterialIcon
                  name="expand_more"
                  className="mt-0.5 shrink-0 text-[22px] text-[#434654] transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[#434654] md:text-[0.95rem]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiRecruitingAgentFinalCta() {
  return (
    <section className="relative overflow-hidden bg-[#050914] px-4 py-24 text-white md:px-8 md:py-32 lg:px-12">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,80,203,0.35),_transparent_58%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8eb0ff]">
          AI recruiting agent
        </p>
        <h2 className="mt-5 text-[1.85rem] font-bold leading-tight tracking-tight md:text-[2.75rem]">
          Call applicants.
          <span className="mt-2 block">Screen them by voice.</span>
          <span className="mt-2 block text-white/75">Hand qualified candidates to recruiters.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
          See Huntlo&apos;s AI recruiting agent call, screen, book interviews and follow up, with
          recruiters in charge of every hiring decision.
        </p>
        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <BookDemoLink className={primaryCtaClass}>Book Enterprise Demo</BookDemoLink>
          <Link href="/ai-voice-recruiter" className={secondaryCtaClass}>
            Explore AI Voice Recruiter
          </Link>
          <Link href="#ai-recruiting-agent-workflow" className={ghostCtaClass}>
            See how the agent calls and screens
          </Link>
        </div>
      </div>
    </section>
  );
}
