"use client";

import { motion } from "motion/react";

import { REACTIVATION_CAPACITY_STATS } from "@/lib/aiVoiceCandidateDatabaseReactivation";

type AiVoiceCandidateDatabaseReactivationStatsProps = {
  reduceMotion: boolean;
};

export function AiVoiceCandidateDatabaseReactivationStats({
  reduceMotion,
}: AiVoiceCandidateDatabaseReactivationStatsProps) {
  return (
    <section className="border-y border-[#c3c6d6]/25 bg-white px-4 py-14 md:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0050cb]">
          Agency reactivation capacity
        </p>
        <h2 className="mt-3 max-w-2xl text-xl font-bold tracking-tight text-[#141b2b] md:text-2xl">
          Calls per hour and connect outcomes that matter for stale databases
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REACTIVATION_CAPACITY_STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.05 }}
              className="rounded-2xl border border-[#c3c6d6]/35 bg-[#f7f8fc] px-5 py-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0050cb]">
                {stat.label}
              </p>
              <p className="mt-2 text-sm font-medium leading-snug text-[#141b2b]">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
