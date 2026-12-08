"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { BookDemoLink } from "@/components/landing/BookDemoLink";

import { primaryCtaClass, secondaryCtaClass } from "./ctaClasses";
import { OrchestrationLayersVisual } from "./OrchestrationLayersVisual";

type AiRecruitingWorkflowOrchestrationHeroProps = {
  reduceMotion: boolean;
};

export function AiRecruitingWorkflowOrchestrationHero({
  reduceMotion,
}: AiRecruitingWorkflowOrchestrationHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#e8eef7] bg-[#f8fafc]">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-24 top-0 h-[28rem] w-[28rem] rounded-full bg-[#dbe8ff]/70 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[24rem] w-[24rem] rounded-full bg-[#eef3ff] blur-[100px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-12 lg:py-32">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0050cb]">
            AI recruiting workflow orchestration · US
          </p>
          <h1 className="mt-5 max-w-xl text-[2rem] font-bold leading-[1.12] tracking-tight text-[#141b2b] sm:text-[2.4rem] md:text-[3rem]">
            AI recruiting workflow orchestration software
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5b6478] md:text-lg">
            Orchestrate recruiting workflows so each stage triggers the next: AI calls, candidate
            replies, approvals and handoffs move without manual reminders.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5b6478] md:text-lg">
            Connect orchestration to{" "}
            <Link
              href="/ai-voice-recruiter"
              className="font-semibold text-[#0050cb] underline-offset-2 hover:underline"
            >
              AI Voice Recruiter
            </Link>{" "}
            and{" "}
            <Link
              href="/platform/voice-ai"
              className="font-semibold text-[#0050cb] underline-offset-2 hover:underline"
            >
              Voice AI infrastructure
            </Link>{" "}
            so call outcomes and replies trigger the next workflow step automatically.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/workflow-orchestration" className={primaryCtaClass}>
              Explore Workflow Orchestration
            </Link>
            <BookDemoLink className={secondaryCtaClass}>
              Discuss Recruiting Workflow Orchestration
            </BookDemoLink>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.08 }}
        >
          <OrchestrationLayersVisual reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
}
