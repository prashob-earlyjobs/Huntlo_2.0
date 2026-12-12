"use client";

import { motion } from "motion/react";

import { DELIVERY_VOICE_PROOF_POINTS } from "@/lib/aiVoiceDeliveryPartnerHiring";

type AiVoiceDeliveryPartnerProofPointsProps = {
  reduceMotion: boolean;
};

export function AiVoiceDeliveryPartnerProofPoints({
  reduceMotion,
}: AiVoiceDeliveryPartnerProofPointsProps) {
  return (
    <section className="border-y border-[#e8eef7] bg-white px-4 py-14 md:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]">
          Proof vs call-only voice tools
        </p>
        <h2 className="mt-3 max-w-2xl text-xl font-bold tracking-tight text-[#0b1220] md:text-2xl">
          Sourcing, voice screening and joining confirmation in one delivery hiring flow
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_VOICE_PROOF_POINTS.map((point, index) => (
            <motion.div
              key={point.label}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.05 }}
              className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] px-5 py-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2563eb]">
                {point.label}
              </p>
              <p className="mt-2 text-sm font-medium leading-snug text-[#0b1220]">
                {point.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
