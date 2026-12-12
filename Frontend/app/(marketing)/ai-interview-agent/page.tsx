import type { Metadata } from "next";

import { AiInterviewAgentPage } from "@/components/landing/ai-interview-agent/AiInterviewAgentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_INTERVIEW_AGENT_PATH,
  aiInterviewAgentMetadata,
} from "@/lib/aiInterviewAgent";

export const metadata: Metadata = aiInterviewAgentMetadata();

export default function AiInterviewAgentRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_INTERVIEW_AGENT_PATH)} />
      <AiInterviewAgentPage />
    </>
  );
}
