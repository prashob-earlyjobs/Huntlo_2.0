"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { BookDemoLink } from "@/components/landing/BookDemoLink";

import { primaryCtaClass, secondaryCtaClass } from "./ctaClasses";
import { SchedulingCalendarVisual } from "./SchedulingCalendarVisual";

type AiInterviewSchedulingAutomationHeroProps = {
  reduceMotion: boolean;
};

export function AiInterviewSchedulingAutomationHero({
  reduceMotion,
}: AiInterviewSchedulingAutomationHeroProps) {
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
            AI interview scheduling · US
          </p>
          <h1 className="mt-5 max-w-xl text-[2rem] font-bold leading-[1.12] tracking-tight text-[#141b2b] sm:text-[2.4rem] md:text-[3rem]">
            AI interview scheduling with voice agents
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5b6478] md:text-lg">
            US-focused AI interview scheduling where voice agents confirm times and send
            reminders by phone while recruiters approve every step. Huntlo keeps panel
            coordination, reschedules, and candidate questions on one workflow with full
            transcripts.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5b6478] md:text-lg">
            See{" "}
            <Link href="/ai-voice-recruiter" className="font-semibold text-[#0050cb] underline-offset-2 hover:underline">
              AI Voice Recruiter
            </Link>{" "}
            and{" "}
            <Link href="/platform/voice-ai" className="font-semibold text-[#0050cb] underline-offset-2 hover:underline">
              Voice AI
            </Link>{" "}
            for how calling fits your interview stack.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/ai-scheduling-agent" className={primaryCtaClass}>
              Explore Interview Automation
            </Link>
            <BookDemoLink className={secondaryCtaClass}>
              Discuss Interview Coordination
            </BookDemoLink>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.08 }}
        >
          <SchedulingCalendarVisual reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
}
