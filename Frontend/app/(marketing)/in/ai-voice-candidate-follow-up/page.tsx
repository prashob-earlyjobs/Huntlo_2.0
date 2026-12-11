import type { Metadata } from "next";

import { AiVoiceCandidateFollowUpPage } from "@/components/landing/ai-voice-candidate-follow-up/AiVoiceCandidateFollowUpPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_CANDIDATE_FOLLOW_UP_FAQS,
  AI_VOICE_CANDIDATE_FOLLOW_UP_PATH,
  AI_VOICE_CANDIDATE_FOLLOW_UP_SEO,
  aiVoiceCandidateFollowUpMetadata,
} from "@/lib/aiVoiceCandidateFollowUp";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiVoiceCandidateFollowUpMetadata();

const schemaName = schemaDisplayName(AI_VOICE_CANDIDATE_FOLLOW_UP_SEO.title);

export default function AiVoiceCandidateFollowUpRoutePage() {
  const pageUrl = absoluteUrl(AI_VOICE_CANDIDATE_FOLLOW_UP_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_VOICE_CANDIDATE_FOLLOW_UP_SEO.description,
            serviceType: "AI candidate follow-up calls",
            areaServed: "India",
            availableLanguage: ["en", "hi"],
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "India", item: absoluteUrl("/in/ai-recruiting-agent") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_CANDIDATE_FOLLOW_UP_FAQS]),
        ]}
      />
      <AiVoiceCandidateFollowUpPage />
    </>
  );
}
