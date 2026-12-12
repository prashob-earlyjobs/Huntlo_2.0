import type { Metadata } from "next";

import { AiVoiceCandidateScreeningPage } from "@/components/landing/ai-voice-candidate-screening/AiVoiceCandidateScreeningPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_CANDIDATE_SCREENING_FAQS,
  aiVoiceCandidateScreeningMetadata,
} from "@/lib/aiVoiceCandidateScreening";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { IN_AI_VOICE_CANDIDATE_SCREENING_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiVoiceCandidateScreeningMetadata();

export default function AiVoiceCandidateScreeningRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          IN_AI_VOICE_CANDIDATE_SCREENING_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...AI_VOICE_CANDIDATE_SCREENING_FAQS]),
        ]}
      />
      <AiVoiceCandidateScreeningPage />
    </>
  );
}
