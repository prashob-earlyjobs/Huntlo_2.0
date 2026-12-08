import type { Metadata } from "next";

import { AiVoiceCandidateDatabaseReactivationPage } from "@/components/landing/ai-voice-candidate-database-reactivation/AiVoiceCandidateDatabaseReactivationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_CANDIDATE_DATABASE_REACTIVATION_FAQS,
  AI_VOICE_CANDIDATE_DATABASE_REACTIVATION_SEO,
  aiVoiceCandidateDatabaseReactivationMetadata,
} from "@/lib/aiVoiceCandidateDatabaseReactivation";
import { faqPageJsonLd, voiceProductGraphJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = aiVoiceCandidateDatabaseReactivationMetadata();

export default function AiVoiceCandidateDatabaseReactivationRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/in/ai-voice-candidate-database-reactivation#webpage",
            url: "https://www.huntlo.ai/in/ai-voice-candidate-database-reactivation",
            name: AI_VOICE_CANDIDATE_DATABASE_REACTIVATION_SEO.title,
            description: AI_VOICE_CANDIDATE_DATABASE_REACTIVATION_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              {
                name: "Candidate Database Reactivation",
                item: "https://www.huntlo.ai/in/ai-voice-candidate-database-reactivation",
              },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_CANDIDATE_DATABASE_REACTIVATION_FAQS]),
        ]}
      />
      <AiVoiceCandidateDatabaseReactivationPage />
    </>
  );
}
