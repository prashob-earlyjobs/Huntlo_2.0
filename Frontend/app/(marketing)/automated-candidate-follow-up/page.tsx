import type { Metadata } from "next";

import { AutomatedCandidateFollowUpPage } from "@/components/landing/automated-candidate-follow-up/AutomatedCandidateFollowUpPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AUTOMATED_CANDIDATE_FOLLOW_UP_FAQS,
  AUTOMATED_CANDIDATE_FOLLOW_UP_PATH,
  AUTOMATED_CANDIDATE_FOLLOW_UP_SEO,
  automatedCandidateFollowUpMetadata,
} from "@/lib/automatedCandidateFollowUp";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = automatedCandidateFollowUpMetadata();

export default function AutomatedCandidateFollowUpRoutePage() {
  const pageUrl = absoluteUrl(AUTOMATED_CANDIDATE_FOLLOW_UP_PATH);
  const schemaName = schemaDisplayName(AUTOMATED_CANDIDATE_FOLLOW_UP_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AUTOMATED_CANDIDATE_FOLLOW_UP_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AUTOMATED_CANDIDATE_FOLLOW_UP_FAQS]),
        ]}
      />
      <AutomatedCandidateFollowUpPage />
    </>
  );
}