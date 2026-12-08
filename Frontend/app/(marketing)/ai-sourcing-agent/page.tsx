import type { Metadata } from "next";

import { AiSourcingAgentPage } from "@/components/landing/ai-sourcing-agent/AiSourcingAgentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_SOURCING_AGENT_FAQS,
  AI_SOURCING_AGENT_PATH,
  AI_SOURCING_AGENT_SEO,
  aiSourcingAgentMetadata,
} from "@/lib/aiSourcingAgent";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiSourcingAgentMetadata();

export default function AiSourcingAgentRoutePage() {
  const pageUrl = absoluteUrl(AI_SOURCING_AGENT_PATH);
  const schemaName = schemaDisplayName(AI_SOURCING_AGENT_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_SOURCING_AGENT_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_SOURCING_AGENT_FAQS]),
        ]}
      />
      <AiSourcingAgentPage />
    </>
  );
}