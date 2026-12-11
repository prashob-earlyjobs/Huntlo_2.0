import type { Metadata } from "next";

import { AgenticAiRecruitingSoftwarePage } from "@/components/landing/agentic-ai-recruiting-software/AgenticAiRecruitingSoftwarePage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AGENTIC_AI_RECRUITING_SOFTWARE_FAQS,
  AGENTIC_AI_RECRUITING_SOFTWARE_PATH,
  AGENTIC_AI_RECRUITING_SOFTWARE_SEO,
  agenticAiRecruitingSoftwareMetadata,
} from "@/lib/agenticAiRecruitingSoftware";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = agenticAiRecruitingSoftwareMetadata();

export default function AgenticAiRecruitingSoftwareRoutePage() {
  const pageUrl = absoluteUrl(AGENTIC_AI_RECRUITING_SOFTWARE_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(AGENTIC_AI_RECRUITING_SOFTWARE_SEO.title),
            description: AGENTIC_AI_RECRUITING_SOFTWARE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              {
                name: "Agentic AI Recruiting Software",
                item: pageUrl,
              },
            ],
          }),
          faqPageJsonLd([...AGENTIC_AI_RECRUITING_SOFTWARE_FAQS]),
        ]}
      />
      <AgenticAiRecruitingSoftwarePage />
    </>
  );
}