import type { Metadata } from "next";

import { AgenticAiRecruitingSoftwarePage } from "@/components/landing/agentic-ai-recruiting-software/AgenticAiRecruitingSoftwarePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AGENTIC_AI_RECRUITING_SOFTWARE_PATH,
  agenticAiRecruitingSoftwareMetadata,
} from "@/lib/agenticAiRecruitingSoftware";

export const metadata: Metadata = agenticAiRecruitingSoftwareMetadata();

export default function AgenticAiRecruitingSoftwareRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AGENTIC_AI_RECRUITING_SOFTWARE_PATH)} />
      <AgenticAiRecruitingSoftwarePage />
    </>
  );
}