"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { BookDemoLink } from "@/components/landing/BookDemoLink";

import { ghostCtaClass, primaryCtaClass, secondaryCtaClass } from "./ctaClasses";
import { OrchestrationLayerVisual } from "./OrchestrationLayerVisual";

type WorkflowOrchestrationHeroProps = {
  reduceMotion: boolean;
};

export function WorkflowOrchestrationHero({ reduceMotion }: WorkflowOrchestrationHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#050914] text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-20 top-8 h-[28rem] w-[28rem] rounded-full bg-[#0050cb]/25 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[26rem] w-[26rem] rounded-full bg-[#1a3a8a]/30 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:px-12 lg:py-36">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8eb0ff]">
            Workflow Orchestration
          </p>
          <h1 className="mt-5 max-w-xl text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-[2.45rem] md:text-[3.1rem] lg:text-[3.3rem]">
            Recruiting workflow
            <span className="mt-2 block text-white/75">orchestration</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Orchestrate recruiting steps so each one triggers the next: AI calls, reminders,
            approvals and handoffs run on rules, with recruiters in control. One workflow can
            trigger a screen call, wait for a transcript, schedule the next conversation, and
            escalate to a human when the agent hits an edge case.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Steps connect through the{" "}
            <Link
              href="/platform/voice-ai"
              className="font-semibold text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              Voice AI platform
            </Link>
            ; recruiters set approval gates before candidates advance. Pair orchestration with{" "}
            <Link
              href="/screening"
              className="font-semibold text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              screening
            </Link>{" "}
            and your{" "}
            <Link
              href="/ai-voice-recruiter"
              className="font-semibold text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              AI voice recruiter
            </Link>{" "}
            so voice work stays in sync across every stage.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="#workflow-intelligence" className={primaryCtaClass}>
              Explore Orchestration
            </Link>
            <Link href="/platform/voice-ai" className={secondaryCtaClass}>
              Voice AI Platform
            </Link>
            <BookDemoLink className={ghostCtaClass}>Book Demo</BookDemoLink>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.1 }}
        >
          <OrchestrationLayerVisual reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
}
