import type { Metadata } from "next";

import { AiCandidateReEngagementPage } from "@/components/landing/ai-candidate-re-engagement/AiCandidateReEngagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_CANDIDATE_RE_ENGAGEMENT_PATH,
  aiCandidateReEngagementMetadata,
} from "@/lib/aiCandidateReEngagement";

export const metadata: Metadata = aiCandidateReEngagementMetadata();

export default function AiCandidateReEngagementRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_CANDIDATE_RE_ENGAGEMENT_PATH)} />
      <AiCandidateReEngagementPage />
    </>
  );
}