"use client";

import { motion } from "motion/react";

import { AGENCY_CALLING_PROOF_POINTS } from "@/lib/aiRecruitmentCallingStaffingAgencies";

type AiRecruitmentCallingStaffingAgenciesProofProps = {
  reduceMotion: boolean;
};

export function AiRecruitmentCallingStaffingAgenciesProof({
  reduceMotion,
}: AiRecruitmentCallingStaffingAgenciesProofProps) {
  return (
    <section className="border-y border-[#e8eef7] bg-white px-4 py-14 md:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0050cb]">
          What agencies measure
        </p>
        <h2 className="mt-3 max-w-2xl text-[1.45rem] font-bold leading-tight tracking-tight text-[#141b2b] md:text-[1.75rem]">
          Proof that first calls move client delivery forward
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AGENCY_CALLING_PROOF_POINTS.map((point, index) => (
            <motion.div
              key={point.label}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.05 }}
              className="rounded-2xl border border-[#e8eef7] bg-[#f8fafc] px-5 py-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0050cb]">
                {point.label}
              </p>
              <p className="mt-2 text-sm font-medium leading-snug text-[#141b2b]">
                {point.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
