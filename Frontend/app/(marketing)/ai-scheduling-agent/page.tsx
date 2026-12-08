import type { Metadata } from "next";

import { AiSchedulingAgentPage } from "@/components/landing/ai-scheduling-agent/AiSchedulingAgentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  AI_SCHEDULING_AGENT_FAQS,
  AI_SCHEDULING_AGENT_PATH,
  AI_SCHEDULING_AGENT_SEO,
  aiSchedulingAgentMetadata,
} from "@/lib/aiSchedulingAgent";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiSchedulingAgentMetadata();

export default function AiSchedulingAgentRoutePage() {
  const pageUrl = absoluteUrl(AI_SCHEDULING_AGENT_PATH);
  const schemaName = schemaDisplayName(AI_SCHEDULING_AGENT_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_SCHEDULING_AGENT_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_SCHEDULING_AGENT_FAQS]),
        ]}
      />
      <AiSchedulingAgentPage />
    </>
  );
}
