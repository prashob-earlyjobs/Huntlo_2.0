"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { BookDemoLink } from "@/components/landing/BookDemoLink";

import { ghostCtaClass, primaryCtaClass, secondaryCtaClass } from "./ctaClasses";
import { ResponseSignalVisual } from "./ResponseSignalVisual";

type OutreachEngineHeroProps = {
  reduceMotion: boolean;
};

export function OutreachEngineHero({ reduceMotion }: OutreachEngineHeroProps) {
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
            AI Outreach Engine
          </p>
          <h1 className="mt-5 max-w-xl text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-[2.45rem] md:text-[3.1rem] lg:text-[3.3rem]">
            AI Outreach Engine:
            <span className="mt-2 block text-white/75">Voice, WhatsApp &amp; Email</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Run outreach at the volume hiring demands without losing reply quality. Huntlo&apos;s
            outreach engine coordinates AI voice calls, WhatsApp and email sequences with timed
            follow-ups, reply detection and recruiter handoff on every channel — one timeline per
            candidate, not three disconnected tools.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Candidates hear natural voice screens in Hindi, English and regional languages; texters get
            WhatsApp continuity; email catches the rest. Your team steps in when interest is clear,
            with transcripts and thread history ready for{" "}
            <Link href="/screening" className="text-[#8eb0ff] underline-offset-2 hover:underline">
              screening
            </Link>{" "}
            or a live call via the{" "}
            <Link
              href="/ai-voice-recruiter"
              className="text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              AI voice recruiter
            </Link>{" "}
            on the{" "}
            <Link
              href="/platform/voice-ai"
              className="text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              voice AI platform
            </Link>
            .
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/ai-voice-recruiter" className={primaryCtaClass}>
              AI Voice Recruiter
            </Link>
            <Link href="#conversation-intelligence" className={secondaryCtaClass}>
              Explore Outreach Engine
            </Link>
            <BookDemoLink className={ghostCtaClass}>Book Demo</BookDemoLink>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.1 }}
        >
          <ResponseSignalVisual reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
}
