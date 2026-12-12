"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { BookDemoLink } from "@/components/landing/BookDemoLink";

import { AgenticOrbitVisual } from "./AgenticOrbitVisual";
import { ghostCtaClass, primaryCtaClass, secondaryCtaClass } from "./ctaClasses";

type RecruitingAgentsHeroProps = {
  reduceMotion: boolean;
};

export function RecruitingAgentsHero({ reduceMotion }: RecruitingAgentsHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#050914] text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-24 top-10 h-[28rem] w-[28rem] rounded-full bg-[#0050cb]/25 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[32rem] w-[32rem] rounded-full bg-[#1a3a8a]/35 blur-[140px]" />
        {!reduceMotion ? (
          <motion.div
            className="absolute left-1/2 top-1/3 h-px w-[120%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#0050cb]/40 to-transparent"
            animate={{ opacity: [0.2, 0.7, 0.2], x: ["-8%", "8%", "-8%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        ) : null}
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-12 lg:py-36">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8eb0ff]">
            AI Recruiting Agents
          </p>
          <h1 className="mt-5 max-w-xl text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-[2.45rem] md:text-[3.1rem] lg:text-[3.4rem]">
            AI Recruiting Agents:
            <span className="mt-2 block text-white/75">Voice, Sourcing, Scheduling</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Meet Huntlo&apos;s AI recruiting agents for sourcing, voice screening, interviews,
            scheduling and follow-ups, each working under recruiter-set rules.
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Voice agents work in Hindi, English and regional languages — every call has transcripts,
            scores, and recruiter approval before candidates advance.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/ai-screening-agent" className={primaryCtaClass}>
              AI Screening Agent
            </Link>
            <Link href="/ai-interview-agent" className={secondaryCtaClass}>
              AI Interview Agent
            </Link>
            <Link href="/ai-scheduling-agent" className={ghostCtaClass}>
              AI Scheduling Agent
            </Link>
            <BookDemoLink className={ghostCtaClass}>Book Enterprise Demo</BookDemoLink>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.12 }}
        >
          <AgenticOrbitVisual reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
}
