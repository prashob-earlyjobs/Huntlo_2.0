"use client";

import { motion } from "motion/react";

import { AI_VOICE_SPECS } from "@/lib/aiVoiceRecruiter";

type SpecsStripProps = {
  reduceMotion?: boolean;
};

export function SpecsStrip({ reduceMotion = false }: SpecsStripProps) {
  return (
    <section className="border-t border-[#c3c6d6]/25 bg-white px-4 py-14 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {AI_VOICE_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="rounded-2xl border border-[#c3c6d6]/35 bg-[#f7f8fc] px-5 py-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0050cb]">
                {spec.label}
              </p>
              <p className="mt-2 text-sm font-medium leading-snug text-[#141b2b]">{spec.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
