import type { Metadata } from "next";

import { AutomatedCandidateFollowUpPage } from "@/components/landing/automated-candidate-follow-up/AutomatedCandidateFollowUpPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AUTOMATED_CANDIDATE_FOLLOW_UP_FAQS,
  automatedCandidateFollowUpMetadata,
} from "@/lib/automatedCandidateFollowUp";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { AUTOMATED_CANDIDATE_FOLLOW_UP_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = automatedCandidateFollowUpMetadata();

export default function AutomatedCandidateFollowUpRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          AUTOMATED_CANDIDATE_FOLLOW_UP_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...AUTOMATED_CANDIDATE_FOLLOW_UP_FAQS]),
        ]}
      />
      <AutomatedCandidateFollowUpPage />
    </>
  );
}