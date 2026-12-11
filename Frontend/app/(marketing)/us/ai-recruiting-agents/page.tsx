import type { Metadata } from "next";

import { AiRecruitingAgentsPage } from "@/components/landing/ai-recruiting-agents/AiRecruitingAgentsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_AGENTS_FAQS,
  AI_RECRUITING_AGENTS_PATH,
  AI_RECRUITING_AGENTS_SEO,
  aiRecruitingAgentsMetadata,
} from "@/lib/aiRecruitingAgents";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitingAgentsMetadata();

export default function AiRecruitingAgentsRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITING_AGENTS_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(AI_RECRUITING_AGENTS_SEO.title),
            description: AI_RECRUITING_AGENTS_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "AI Recruiting Agents", item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITING_AGENTS_FAQS]),
        ]}
      />
      <AiRecruitingAgentsPage />
    </>
  );
}