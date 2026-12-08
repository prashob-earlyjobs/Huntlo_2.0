"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { BookDemoLink } from "@/components/landing/BookDemoLink";

import { ghostCtaClass, primaryCtaClass, secondaryCtaClass } from "./ctaClasses";
import { DiscoveryIslandVisual } from "./DiscoveryIslandVisual";

type CandidateSourcingHeroProps = {
  reduceMotion: boolean;
};

export function CandidateSourcingHero({ reduceMotion }: CandidateSourcingHeroProps) {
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
            AI Candidate Sourcing
          </p>
          <h1 className="mt-5 max-w-xl text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-[2.45rem] md:text-[3.1rem] lg:text-[3.3rem]">
            AI Candidate Sourcing with
            <span className="mt-2 block text-white/75">Instant Voice Outreach</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Source candidates across job boards, databases and your own lists — then trigger AI voice
            or WhatsApp outreach the moment a profile fits. Huntlo confirms interest, availability
            and basic fit before a recruiter dials or drafts a message, so your team spends time on
            candidates who are ready to talk.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Voice screens run in Hindi, English and regional languages with transcripts on every
            channel. When you need broader discovery first, pair instant outreach with{" "}
            <Link href="/platform/ai-sourcing" className="text-[#8eb0ff] underline-offset-2 hover:underline">
              platform AI sourcing
            </Link>
            , then hand warm responders to{" "}
            <Link href="/screening" className="text-[#8eb0ff] underline-offset-2 hover:underline">
              screening
            </Link>{" "}
            or live recruiter calls with full context.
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
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.1 }}
        >
          <DiscoveryIslandVisual reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
}
