import type { Metadata } from "next";

import { CandidateOutreachPageContent } from "@/components/marketing/candidate-outreach/CandidateOutreachPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CANDIDATE_OUTREACH_FAQS,
  CANDIDATE_OUTREACH_PATH,
  CANDIDATE_OUTREACH_SEO,
  candidateOutreachMetadata,
} from "@/lib/candidateOutreach";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = candidateOutreachMetadata();

export default function CandidateOutreachPage() {
  const pageUrl = absoluteUrl(CANDIDATE_OUTREACH_PATH);
  const schemaName = schemaDisplayName(CANDIDATE_OUTREACH_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: CANDIDATE_OUTREACH_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...CANDIDATE_OUTREACH_FAQS]),
        ]}
      />
      <CandidateOutreachPageContent />
    </>
  );
}
