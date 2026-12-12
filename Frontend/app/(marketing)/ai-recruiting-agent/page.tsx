import type { Metadata } from "next";

import { AiRecruitingAgentPage } from "@/components/landing/ai-recruiting-agent/AiRecruitingAgentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { AI_RECRUITING_AGENT_FAQS, aiRecruitingAgentMetadata } from "@/lib/aiRecruitingAgent";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { AI_RECRUITING_AGENT_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiRecruitingAgentMetadata();

export default function AiRecruitingAgentRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          AI_RECRUITING_AGENT_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...AI_RECRUITING_AGENT_FAQS]),
        ]}
      />
      <AiRecruitingAgentPage />
    </>
  );
}
