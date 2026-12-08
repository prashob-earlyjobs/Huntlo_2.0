import type { Metadata } from "next";

import { AiRecruitingAgentPage } from "@/components/landing/ai-recruiting-agent/AiRecruitingAgentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_AGENT_FAQS,
  AI_RECRUITING_AGENT_SEO,
  aiRecruitingAgentMetadata,
} from "@/lib/aiRecruitingAgent";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = aiRecruitingAgentMetadata();

const schemaName = schemaDisplayName(AI_RECRUITING_AGENT_SEO.title);

export default function AiRecruitingAgentRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/ai-recruiting-agent#webpage",
            url: "https://www.huntlo.ai/ai-recruiting-agent",
            name: schemaName,
            description: AI_RECRUITING_AGENT_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: schemaName, item: "https://www.huntlo.ai/ai-recruiting-agent" },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITING_AGENT_FAQS]),
        ]}
      />
      <AiRecruitingAgentPage />
    </>
  );
}
