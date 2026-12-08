import type { Metadata } from "next";

import { AiScreeningAgentPage } from "@/components/landing/ai-screening-agent/AiScreeningAgentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  AI_SCREENING_AGENT_FAQS,
  AI_SCREENING_AGENT_PATH,
  AI_SCREENING_AGENT_SEO,
  aiScreeningAgentMetadata,
} from "@/lib/aiScreeningAgent";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiScreeningAgentMetadata();

export default function AiScreeningAgentRoutePage() {
  const pageUrl = absoluteUrl(AI_SCREENING_AGENT_PATH);
  const schemaName = schemaDisplayName(AI_SCREENING_AGENT_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_SCREENING_AGENT_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_SCREENING_AGENT_FAQS]),
        ]}
      />
      <AiScreeningAgentPage />
    </>
  );
}
