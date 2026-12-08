import type { Metadata } from "next";

import { AiPassiveCandidateEngagementPage } from "@/components/landing/ai-passive-candidate-engagement/AiPassiveCandidateEngagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_PASSIVE_CANDIDATE_ENGAGEMENT_FAQS,
  AI_PASSIVE_CANDIDATE_ENGAGEMENT_PATH,
  AI_PASSIVE_CANDIDATE_ENGAGEMENT_SEO,
  aiPassiveCandidateEngagementMetadata,
} from "@/lib/aiPassiveCandidateEngagement";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiPassiveCandidateEngagementMetadata();

const schemaName = schemaDisplayName(AI_PASSIVE_CANDIDATE_ENGAGEMENT_SEO.title);

export default function AiPassiveCandidateEngagementRoutePage() {
  const pageUrl = absoluteUrl(AI_PASSIVE_CANDIDATE_ENGAGEMENT_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_PASSIVE_CANDIDATE_ENGAGEMENT_SEO.description,
            serviceType: "passive candidate engagement",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_PASSIVE_CANDIDATE_ENGAGEMENT_FAQS]),
        ]}
      />
      <AiPassiveCandidateEngagementPage />
    </>
  );
}