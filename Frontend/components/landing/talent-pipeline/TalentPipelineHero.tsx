"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { BookDemoLink } from "@/components/landing/BookDemoLink";

import { ghostCtaClass, primaryCtaClass, secondaryCtaClass } from "./ctaClasses";
import { TalentNetworkVisual } from "./TalentNetworkVisual";

type TalentPipelineHeroProps = {
  reduceMotion: boolean;
};

export function TalentPipelineHero({ reduceMotion }: TalentPipelineHeroProps) {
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
            Talent Pipeline
          </p>
          <h1 className="mt-5 max-w-xl text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-[2.45rem] md:text-[3.1rem] lg:text-[3.3rem]">
            Talent pipeline management
            <span className="mt-2 block text-white/75">with AI voice outreach</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Build and maintain a talent pipeline for roles you hire often or might open later. Tag
            passive candidates by skills and interest, then let AI voice outreach keep them engaged
            until the right job appears—without manual check-in spreadsheets.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Voice follow-ups run through your{" "}
            <Link
              href="/ai-voice-recruiter"
              className="font-semibold text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              AI voice recruiter
            </Link>{" "}
            on the{" "}
            <Link
              href="/platform/voice-ai"
              className="font-semibold text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              Voice AI platform
            </Link>
            ; recruiters see transcripts and choose when to re-engage or move someone into active{" "}
            <Link
              href="/screening"
              className="font-semibold text-[#8eb0ff] underline-offset-2 hover:underline"
            >
              screening
            </Link>{" "}
            for a live opening.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="#talent-intelligence" className={primaryCtaClass}>
              Explore Talent Pipeline
            </Link>
            <Link href="/ai-voice-recruiter" className={secondaryCtaClass}>
              AI Voice Recruiter
            </Link>
            <BookDemoLink className={ghostCtaClass}>Book Demo</BookDemoLink>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.1 }}
        >
          <TalentNetworkVisual reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
}
