import type { Metadata } from "next";

import { AgenticHiringPage } from "@/components/landing/agentic-hiring/AgenticHiringPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import { AGENTIC_HIRING_PATH, agenticHiringMetadata } from "@/lib/agenticHiring";

export const metadata: Metadata = agenticHiringMetadata();

export default function AgenticHiringRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AGENTIC_HIRING_PATH)} />
      <AgenticHiringPage />
    </>
  );
}
