"use client";

import { motion } from "motion/react";

import { BPO_VOICE_PROOF_POINTS } from "@/lib/aiVoiceBpoRecruitment";

type AiVoiceBpoProofPointsProps = {
  reduceMotion: boolean;
};

export function AiVoiceBpoProofPoints({ reduceMotion }: AiVoiceBpoProofPointsProps) {
  return (
    <section className="border-y border-[#c3c6d6]/25 bg-white px-4 py-14 md:px-8 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BPO_VOICE_PROOF_POINTS.map((point, index) => (
          <motion.div
            key={point.label}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.05 }}
            className="rounded-2xl border border-[#c3c6d6]/35 bg-[#f7f8fc] px-5 py-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0050cb]">
              {point.label}
            </p>
            <p className="mt-2 text-sm font-medium leading-snug text-[#141b2b]">{point.value}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
