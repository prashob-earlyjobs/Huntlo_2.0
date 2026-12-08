import type { Metadata } from "next";

import { CandidateEngagementPage } from "@/components/landing/candidate-engagement/CandidateEngagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CANDIDATE_ENGAGEMENT_FAQS,
  CANDIDATE_ENGAGEMENT_PATH,
  CANDIDATE_ENGAGEMENT_SEO,
  candidateEngagementMetadata,
} from "@/lib/candidateEngagement";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = candidateEngagementMetadata();

export default function CandidateEngagementRoutePage() {
  const pageUrl = absoluteUrl(CANDIDATE_ENGAGEMENT_PATH);
  const schemaName = schemaDisplayName(CANDIDATE_ENGAGEMENT_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: CANDIDATE_ENGAGEMENT_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...CANDIDATE_ENGAGEMENT_FAQS]),
        ]}
      />
      <CandidateEngagementPage />
    </>
  );
}