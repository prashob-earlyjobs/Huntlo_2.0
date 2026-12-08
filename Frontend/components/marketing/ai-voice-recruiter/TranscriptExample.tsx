"use client";

import { motion } from "motion/react";

import { CONVERSATION } from "@/lib/aiVoiceRecruiter";

type TranscriptExampleProps = {
  reduceMotion?: boolean;
};

export function TranscriptExample({ reduceMotion = false }: TranscriptExampleProps) {
  return (
    <section className="border-t border-[#c3c6d6]/25 bg-[#f7f8fc] px-4 py-16 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0050cb]">
            Sample transcript
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-epilogue)] text-[1.5rem] font-bold tracking-tight text-[#141b2b] md:text-[1.85rem]">
            What a structured AI voice screen sounds like
          </h2>
          <ol className="mt-8 space-y-3 rounded-2xl border border-[#c3c6d6]/35 bg-white p-5 sm:p-6">
            {CONVERSATION.map((line, index) => (
              <li key={`${line.speaker}-${index}`} className="text-sm leading-relaxed text-[#434654]">
                <span
                  className={
                    line.speaker === "AI"
                      ? "font-semibold text-[#0050cb]"
                      : "font-semibold text-[#141b2b]"
                  }
                >
                  {line.speaker === "AI" ? "AI Voice Recruiter" : "Candidate"}:
                </span>{" "}
                {line.text}
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
