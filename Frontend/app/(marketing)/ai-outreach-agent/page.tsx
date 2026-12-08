import type { Metadata } from "next";

import { AiOutreachAgentPage } from "@/components/landing/ai-outreach-agent/AiOutreachAgentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_OUTREACH_AGENT_FAQS,
  AI_OUTREACH_AGENT_PATH,
  AI_OUTREACH_AGENT_SEO,
  aiOutreachAgentMetadata,
} from "@/lib/aiOutreachAgent";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiOutreachAgentMetadata();

export default function AiOutreachAgentRoutePage() {
  const pageUrl = absoluteUrl(AI_OUTREACH_AGENT_PATH);
  const schemaName = schemaDisplayName(AI_OUTREACH_AGENT_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_OUTREACH_AGENT_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_OUTREACH_AGENT_FAQS]),
        ]}
      />
      <AiOutreachAgentPage />
    </>
  );
}