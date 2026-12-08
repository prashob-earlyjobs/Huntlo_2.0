import type { Metadata } from "next";

import { AiVoiceCandidateScreeningPage } from "@/components/landing/ai-voice-candidate-screening/AiVoiceCandidateScreeningPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_CANDIDATE_SCREENING_FAQS,
  AI_VOICE_CANDIDATE_SCREENING_SEO,
  aiVoiceCandidateScreeningMetadata,
} from "@/lib/aiVoiceCandidateScreening";
import { faqPageJsonLd, voiceProductGraphJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = aiVoiceCandidateScreeningMetadata();

export default function AiVoiceCandidateScreeningRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/in/ai-voice-candidate-screening#webpage",
            url: "https://www.huntlo.ai/in/ai-voice-candidate-screening",
            name: AI_VOICE_CANDIDATE_SCREENING_SEO.title,
            description: AI_VOICE_CANDIDATE_SCREENING_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "India", item: "https://www.huntlo.ai/in/ai-voice-candidate-screening" },
              {
                name: "AI Voice Candidate Screening",
                item: "https://www.huntlo.ai/in/ai-voice-candidate-screening",
              },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_CANDIDATE_SCREENING_FAQS]),
        ]}
      />
      <AiVoiceCandidateScreeningPage />
    </>
  );
}
