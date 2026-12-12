"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";

import { AI_VOICE_COMPARISON } from "@/lib/aiVoiceRecruiter";

type ComparisonSectionProps = {
  reduceMotion?: boolean;
};

export function ComparisonSection({ reduceMotion = false }: ComparisonSectionProps) {
  return (
    <section className="border-t border-[#c3c6d6]/25 bg-[#f7f8fc] px-4 py-20 sm:px-6 md:py-28 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0050cb]">
            Why Huntlo
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-epilogue)] text-[1.75rem] font-bold leading-tight tracking-tight text-[#141b2b] md:text-[2.35rem]">
            AI Voice Recruiter vs Hunar.ai, Bolna, Blue Machines and Jivika
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#434654] md:text-lg">
            Huntlo is the commercial pillar for AI voice recruiting — multilingual screens with
            recruiters in charge of every hiring decision.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {AI_VOICE_COMPARISON.map((column, index) => (
            <motion.article
              key={column.name}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.05 }}
              className={
                column.highlight
                  ? "rounded-2xl border border-[#0050cb]/40 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(0,80,203,0.45)]"
                  : "rounded-2xl border border-[#c3c6d6]/35 bg-white p-6"
              }
            >
              <h3 className="font-[family-name:var(--font-epilogue)] text-lg font-bold text-[#141b2b]">
                {column.name}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-relaxed text-[#434654]">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${column.highlight ? "text-[#0050cb]" : "text-[#8a8fa3]"}`}
                      strokeWidth={2}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
