"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { BookDemoLink } from "@/components/landing/BookDemoLink";
import { MaterialIcon } from "@/components/landing/MaterialIcon";
import { PlatformBreadcrumb } from "@/components/landing/platform-category/PlatformBreadcrumb";
import { CTA } from "@/lib/ctaLabels";

import { primaryCtaClass, secondaryCtaClass } from "./ctaClasses";
import { HiringOsFlowVisual } from "./HiringOsFlowVisual";

type HiringOsHeroProps = {
  reduceMotion: boolean;
};

export function HiringOsHero({ reduceMotion }: HiringOsHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#03060f] text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-24 top-0 h-[32rem] w-[32rem] rounded-full bg-[#0050cb]/26 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[30rem] w-[30rem] rounded-full bg-[#1a3a8a]/32 blur-[130px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pt-10 pb-16 md:px-8 md:pt-12 md:pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-12 lg:pt-14 lg:pb-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <PlatformBreadcrumb current="Huntlo360" />
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8eb0ff]">
            Hiring OS · Category guide
          </p>
          <h1 className="mt-5 max-w-xl text-[2.05rem] font-bold leading-[1.08] tracking-tight sm:text-[2.55rem] md:text-[3.1rem] lg:text-[3.3rem]">
            Hiring OS: One System for
            <span className="mt-2 block text-[#8eb0ff]">Human + AI Hiring</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Huntlo&apos;s hiring OS connects AI voice agents, sourcing, screening and workflows in
            one system — with Hindi, English and regional-language calls, transcripts and
            recruiters approving every decision. Replace tool sprawl with shared context instead of
            more point tools.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookDemoLink className={primaryCtaClass}>{CTA.demo}</BookDemoLink>
            <Link href={CTA.product.href} className={secondaryCtaClass}>
              {CTA.product.label}
            </Link>
          </div>

          <Link
            href="/huntlo360"
            className="group mt-8 flex max-w-xl items-center gap-4 rounded-2xl border border-[#0050cb]/45 bg-[#0050cb]/15 p-4 transition-colors hover:border-[#8eb0ff]/70 hover:bg-[#0050cb]/25"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0050cb] text-sm font-bold text-white">
              360
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-white">Huntlo360 is Huntlo&apos;s AI hiring OS</span>
              <span className="block text-sm text-white/65">
                See how the product implements this category.
              </span>
            </span>
            <MaterialIcon
              name="arrow_forward"
              className="shrink-0 text-[18px]! text-[#8eb0ff] transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: reduceMotion ? 0 : 0.12 }}
        >
          <HiringOsFlowVisual reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
}
