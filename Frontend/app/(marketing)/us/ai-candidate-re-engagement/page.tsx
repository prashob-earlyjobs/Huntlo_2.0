import type { Metadata } from "next";

import { AiCandidateReEngagementPage } from "@/components/landing/ai-candidate-re-engagement/AiCandidateReEngagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_CANDIDATE_RE_ENGAGEMENT_FAQS,
  AI_CANDIDATE_RE_ENGAGEMENT_PATH,
  AI_CANDIDATE_RE_ENGAGEMENT_SEO,
  aiCandidateReEngagementMetadata,
} from "@/lib/aiCandidateReEngagement";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiCandidateReEngagementMetadata();

export default function AiCandidateReEngagementRoutePage() {
  const pageUrl = absoluteUrl(AI_CANDIDATE_RE_ENGAGEMENT_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(AI_CANDIDATE_RE_ENGAGEMENT_SEO.title),
            description: AI_CANDIDATE_RE_ENGAGEMENT_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "AI Candidate Re-Engagement", item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_CANDIDATE_RE_ENGAGEMENT_FAQS]),
        ]}
      />
      <AiCandidateReEngagementPage />
    </>
  );
}