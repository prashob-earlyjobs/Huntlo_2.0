import type { Metadata } from "next";

import { CandidateOutreachPageContent } from "@/components/marketing/candidate-outreach/CandidateOutreachPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  CANDIDATE_OUTREACH_PATH,
  candidateOutreachMetadata,
} from "@/lib/candidateOutreach";

export const metadata: Metadata = candidateOutreachMetadata();

export default function CandidateOutreachPage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(CANDIDATE_OUTREACH_PATH)} />
      <CandidateOutreachPageContent />
    </>
  );
}
