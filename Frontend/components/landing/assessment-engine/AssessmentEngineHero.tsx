"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { BookDemoLink } from "@/components/landing/BookDemoLink";

import { CapabilitySignalVisual } from "./CapabilitySignalVisual";
import { ghostCtaClass, primaryCtaClass, secondaryCtaClass } from "./ctaClasses";

type AssessmentEngineHeroProps = {
  reduceMotion: boolean;
};

export function AssessmentEngineHero({ reduceMotion }: AssessmentEngineHeroProps) {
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
            AI assessment engine
          </p>
          <h1 className="mt-5 max-w-xl text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-[2.45rem] md:text-[3.1rem] lg:text-[3.3rem]">
            AI Assessment Engine for Hiring
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Measure job capability with role-based tests tailored to each opening, then add
            voice-based communication checks that evaluate fluency and clarity in real conversation
            — not only multiple-choice scores. Results score automatically and attach to each
            candidate&apos;s profile alongside screening and interview signals recruiters already
            review.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Pair assessments with{" "}
            <Link
              href="/screening"
              className="font-semibold text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              candidate screening
            </Link>{" "}
            for a complete readiness picture, or deploy standalone tests through{" "}
            <Link
              href="/assessments"
              className="font-semibold text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              Huntlo Assessments
            </Link>
            . Voice-based fluency checks use the same{" "}
            <Link
              href="/platform/voice-ai"
              className="font-semibold text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              Voice AI
            </Link>{" "}
            layer as the{" "}
            <Link
              href="/ai-voice-recruiter"
              className="font-semibold text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              AI Voice Recruiter
            </Link>{" "}
            when spoken communication matters for the role.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookDemoLink className={primaryCtaClass}>Book Enterprise Demo</BookDemoLink>
            <Link href="#capability-intelligence" className={secondaryCtaClass}>
              Explore Capability Intelligence™
            </Link>
            <Link href="/demo" className={ghostCtaClass}>
              See Huntlo In Action
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.1 }}
        >
          <CapabilitySignalVisual reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
}
