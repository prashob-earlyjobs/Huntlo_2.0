import type { Metadata } from "next";

import { CandidateSourcingPage } from "@/components/landing/candidate-sourcing/CandidateSourcingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CANDIDATE_SOURCING_FAQS,
  CANDIDATE_SOURCING_PATH,
  CANDIDATE_SOURCING_SEO,
  candidateSourcingMetadata,
} from "@/lib/candidateSourcing";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = candidateSourcingMetadata();

export default function CandidateSourcingRoutePage() {
  const pageUrl = absoluteUrl(CANDIDATE_SOURCING_PATH);
  const schemaName = schemaDisplayName(CANDIDATE_SOURCING_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: CANDIDATE_SOURCING_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...CANDIDATE_SOURCING_FAQS]),
        ]}
      />
      <CandidateSourcingPage />
    </>
  );
}