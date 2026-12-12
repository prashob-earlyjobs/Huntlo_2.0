import type { Metadata } from "next";

import { AiVoiceCandidateAvailabilityScreeningPage } from "@/components/landing/ai-voice-candidate-availability-screening/AiVoiceCandidateAvailabilityScreeningPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_CANDIDATE_AVAILABILITY_SCREENING_FAQS,
  AI_VOICE_CANDIDATE_AVAILABILITY_SCREENING_PATH,
  AI_VOICE_CANDIDATE_AVAILABILITY_SCREENING_SEO,
  aiVoiceCandidateAvailabilityScreeningMetadata,
} from "@/lib/aiVoiceCandidateAvailabilityScreening";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiVoiceCandidateAvailabilityScreeningMetadata();

const schemaName = schemaDisplayName(AI_VOICE_CANDIDATE_AVAILABILITY_SCREENING_SEO.title);

export default function AiVoiceCandidateAvailabilityScreeningRoutePage() {
  const pageUrl = absoluteUrl(AI_VOICE_CANDIDATE_AVAILABILITY_SCREENING_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_VOICE_CANDIDATE_AVAILABILITY_SCREENING_SEO.description,
            serviceType: "AI voice candidate availability screening",
            areaServed: "India",
            availableLanguage: ["en", "hi", "regional languages"],
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "India", item: absoluteUrl("/in/ai-recruiting-agent") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_CANDIDATE_AVAILABILITY_SCREENING_FAQS]),
        ]}
      />
      <AiVoiceCandidateAvailabilityScreeningPage />
    </>
  );
}