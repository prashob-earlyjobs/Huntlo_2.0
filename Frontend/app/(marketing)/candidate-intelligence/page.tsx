import type { Metadata } from "next";

import { CandidateIntelligencePage } from "@/components/landing/candidate-intelligence/CandidateIntelligencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CANDIDATE_INTELLIGENCE_FAQS,
  CANDIDATE_INTELLIGENCE_PATH,
  CANDIDATE_INTELLIGENCE_SEO,
  candidateIntelligenceMetadata,
} from "@/lib/candidateIntelligence";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = candidateIntelligenceMetadata();

export default function CandidateIntelligenceRoutePage() {
  const pageUrl = absoluteUrl(CANDIDATE_INTELLIGENCE_PATH);
  const schemaName = schemaDisplayName(CANDIDATE_INTELLIGENCE_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: CANDIDATE_INTELLIGENCE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...CANDIDATE_INTELLIGENCE_FAQS]),
        ]}
      />
      <CandidateIntelligencePage />
    </>
  );
}