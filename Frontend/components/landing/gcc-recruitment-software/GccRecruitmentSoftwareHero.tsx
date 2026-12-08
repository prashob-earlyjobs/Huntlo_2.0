"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { BookDemoLink } from "@/components/landing/BookDemoLink";

import { ghostCtaClass, primaryCtaClass, secondaryCtaClass } from "./ctaClasses";
import { GccCommandCenterVisual } from "./GccCommandCenterVisual";

type GccRecruitmentSoftwareHeroProps = {
  reduceMotion: boolean;
};

export function GccRecruitmentSoftwareHero({
  reduceMotion,
}: GccRecruitmentSoftwareHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#050914] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,_rgba(0,80,203,0.28),_transparent_50%)]" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-12 lg:py-32">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8eb0ff]">
            GCC Recruitment Software
          </p>
          <h1 className="mt-5 max-w-xl text-[2.1rem] font-bold leading-[1.08] tracking-tight sm:text-[2.6rem] md:text-[3.1rem]">
            GCC Recruitment Software with AI Voice Screening
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65 md:text-lg">
            Build GCC teams faster with AI sourcing, voice screening and governed workflows for
            engineering, data and operations roles.
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/65 md:text-lg">
            Voice agents screen in Hindi, English and regional languages; recruiters review
            transcripts and approve every shortlist before interviews.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/ai-voice-recruiter" className={primaryCtaClass}>
              AI Voice Recruiter
            </Link>
            <Link href="/platform/voice-ai" className={secondaryCtaClass}>
              Voice AI Platform
            </Link>
            <BookDemoLink className={ghostCtaClass}>Book Demo</BookDemoLink>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.08 }}
        >
          <GccCommandCenterVisual reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
}
