import type { Metadata } from "next";

import { AiInterviewAgentPage } from "@/components/landing/ai-interview-agent/AiInterviewAgentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  AI_INTERVIEW_AGENT_FAQS,
  AI_INTERVIEW_AGENT_PATH,
  AI_INTERVIEW_AGENT_SEO,
  aiInterviewAgentMetadata,
} from "@/lib/aiInterviewAgent";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiInterviewAgentMetadata();

export default function AiInterviewAgentRoutePage() {
  const pageUrl = absoluteUrl(AI_INTERVIEW_AGENT_PATH);
  const schemaName = schemaDisplayName(AI_INTERVIEW_AGENT_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_INTERVIEW_AGENT_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_INTERVIEW_AGENT_FAQS]),
        ]}
      />
      <AiInterviewAgentPage />
    </>
  );
}
