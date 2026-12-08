"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { BPO_VOICE_INTERNAL_LINKS } from "@/lib/aiVoiceBpoRecruitment";

type AiVoiceBpoRelatedLinksProps = {
  reduceMotion: boolean;
};

export function AiVoiceBpoRelatedLinks({ reduceMotion }: AiVoiceBpoRelatedLinksProps) {
  return (
    <section className="border-t border-[#c3c6d6]/25 bg-white px-4 py-16 md:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0050cb]">
            Primary destinations
          </p>
          <h2 className="mt-3 text-[1.5rem] font-bold tracking-tight text-[#141b2b] md:text-[1.85rem]">
            Continue with Huntlo voice AI for hiring
          </h2>
          <ul className="mt-6 divide-y divide-[#eef0f6] border-y border-[#eef0f6] bg-[#f7f8fc]">
            {BPO_VOICE_INTERNAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex items-center justify-between gap-4 px-4 py-4 transition hover:bg-white"
                >
                  <span className="font-semibold text-[#141b2b] group-hover:text-[#0050cb]">
                    {link.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8a8fa3] group-hover:text-[#0050cb]" />
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
