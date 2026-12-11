import type { Metadata } from "next";

import { AiScreeningAgentPage } from "@/components/landing/ai-screening-agent/AiScreeningAgentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_SCREENING_AGENT_PATH,
  aiScreeningAgentMetadata,
} from "@/lib/aiScreeningAgent";

export const metadata: Metadata = aiScreeningAgentMetadata();

export default function AiScreeningAgentRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_SCREENING_AGENT_PATH)} />
      <AiScreeningAgentPage />
    </>
  );
}
