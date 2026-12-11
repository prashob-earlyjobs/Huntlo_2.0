import type { Metadata } from "next";

import { AiVoiceInterviewSchedulingPage } from "@/components/landing/ai-voice-interview-scheduling/AiVoiceInterviewSchedulingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_INTERVIEW_SCHEDULING_FAQS,
  AI_VOICE_INTERVIEW_SCHEDULING_PATH,
  AI_VOICE_INTERVIEW_SCHEDULING_SEO,
  aiVoiceInterviewSchedulingMetadata,
} from "@/lib/aiVoiceInterviewScheduling";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiVoiceInterviewSchedulingMetadata();

const schemaName = schemaDisplayName(AI_VOICE_INTERVIEW_SCHEDULING_SEO.title);

export default function AiVoiceInterviewSchedulingRoutePage() {
  const pageUrl = absoluteUrl(AI_VOICE_INTERVIEW_SCHEDULING_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_VOICE_INTERVIEW_SCHEDULING_SEO.description,
            serviceType: "AI interview scheduling with voice confirmations",
            areaServed: "India",
            availableLanguage: ["en", "hi"],
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "India", item: absoluteUrl("/in/ai-recruiting-agent") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_INTERVIEW_SCHEDULING_FAQS]),
        ]}
      />
      <AiVoiceInterviewSchedulingPage />
    </>
  );
}
