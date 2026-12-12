"use client";

import { motion } from "motion/react";

import { OS_FLOW, TOOL_RESULTS, TOOL_STACK } from "@/lib/hiringOs";

type HiringOsStoryProps = {
  reduceMotion: boolean;
};

export function HiringOsStory({ reduceMotion }: HiringOsStoryProps) {
  return (
    <>
      <section className="border-b border-[#c3c6d6]/30 bg-white px-4 py-12 md:px-8 md:py-16 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0050cb]">
              Fragmented by design
            </p>
            <h2 className="mt-4 text-[1.5rem] font-bold leading-tight tracking-tight text-[#141b2b] md:text-[2rem]">
              Hiring was never designed for modern work.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#434654] md:text-lg">
              Hiring OS connects voice agents, sourcing, screening and workflows in one system.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2 md:gap-3">
            {TOOL_STACK.map((item, index) => (
              <div key={item} className="flex items-center gap-2 md:gap-3">
                <span className="rounded-2xl border border-[#c3c6d6]/40 bg-[#f7f8fc] px-4 py-3 text-sm font-medium text-[#141b2b]">
                  {item}
                </span>
                {index < TOOL_STACK.length - 1 ? (
                  <span className="text-[#0050cb]/40" aria-hidden>
                    +
                  </span>
                ) : null}
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-[#0050cb]">
            Resulting in
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_RESULTS.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-[#c3c6d6]/35 bg-[#f7f8fc] px-4 py-3.5 text-sm font-medium text-[#141b2b]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="hiring-os"
        className="scroll-mt-24 bg-[#070d1a] px-4 py-12 text-white md:px-8 md:py-16 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8eb0ff]">
              Introducing Hiring OS
            </p>
            <h2 className="mt-4 text-[1.5rem] font-bold leading-tight tracking-tight md:text-[2rem]">
              Introducing the AI Native Hiring Operating System.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/65 md:text-lg">
              Imagine hiring where everything continuously improves — no switching tools, no
              managing fragmented workflows, no disconnected experiences.
            </p>
          </div>

          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {OS_FLOW.map((item, index) => (
              <motion.li
                key={item}
                initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.3, delay: reduceMotion ? 0 : index * 0.04 }}
                className="flex h-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <span className="text-[0.65rem] font-semibold tabular-nums text-[#8eb0ff]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold text-white">{item}</span>
              </motion.li>
            ))}
          </ol>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              "No switching tools.",
              "No managing workflows.",
              "No fragmented experiences.",
            ].map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-[#0050cb]/35 bg-[#0050cb]/15 px-5 py-4 text-sm font-semibold text-white"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-lg font-semibold text-white">Everything intelligently connected.</p>
        </div>
      </section>
    </>
  );
}
