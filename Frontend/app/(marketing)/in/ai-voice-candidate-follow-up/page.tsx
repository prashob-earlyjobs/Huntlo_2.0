import type { Metadata } from "next";

import { AiVoiceCandidateFollowUpPage } from "@/components/landing/ai-voice-candidate-follow-up/AiVoiceCandidateFollowUpPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_VOICE_CANDIDATE_FOLLOW_UP_PATH,
  aiVoiceCandidateFollowUpMetadata,
} from "@/lib/aiVoiceCandidateFollowUp";

export const metadata: Metadata = aiVoiceCandidateFollowUpMetadata();

export default function AiVoiceCandidateFollowUpRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_VOICE_CANDIDATE_FOLLOW_UP_PATH)} />
      <AiVoiceCandidateFollowUpPage />
    </>
  );
}
