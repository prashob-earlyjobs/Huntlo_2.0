import type { Metadata } from "next";

import { AiVoiceCandidateDatabaseReactivationPage } from "@/components/landing/ai-voice-candidate-database-reactivation/AiVoiceCandidateDatabaseReactivationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_CANDIDATE_DATABASE_REACTIVATION_FAQS,
  aiVoiceCandidateDatabaseReactivationMetadata,
} from "@/lib/aiVoiceCandidateDatabaseReactivation";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { IN_AI_VOICE_CANDIDATE_DATABASE_REACTIVATION_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiVoiceCandidateDatabaseReactivationMetadata();

export default function AiVoiceCandidateDatabaseReactivationRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          IN_AI_VOICE_CANDIDATE_DATABASE_REACTIVATION_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...AI_VOICE_CANDIDATE_DATABASE_REACTIVATION_FAQS]),
        ]}
      />
      <AiVoiceCandidateDatabaseReactivationPage />
    </>
  );
}
