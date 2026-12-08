import type { Metadata } from "next";

import { CandidateOrchestrationPage } from "@/components/landing/candidate-orchestration/CandidateOrchestrationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  CANDIDATE_ORCHESTRATION_FAQS,
  CANDIDATE_ORCHESTRATION_PATH,
  CANDIDATE_ORCHESTRATION_SEO,
  candidateOrchestrationMetadata,
} from "@/lib/candidateOrchestration";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = candidateOrchestrationMetadata();

export default function CandidateOrchestrationRoutePage() {
  const pageUrl = absoluteUrl(CANDIDATE_ORCHESTRATION_PATH);
  const schemaName = schemaDisplayName(CANDIDATE_ORCHESTRATION_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: CANDIDATE_ORCHESTRATION_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...CANDIDATE_ORCHESTRATION_FAQS]),
        ]}
      />
      <CandidateOrchestrationPage />
    </>
  );
}