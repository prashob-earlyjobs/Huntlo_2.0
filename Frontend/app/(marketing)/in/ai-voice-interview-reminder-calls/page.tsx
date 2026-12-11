import type { Metadata } from "next";

import { AiVoiceInterviewReminderCallsPage } from "@/components/landing/ai-voice-interview-reminder-calls/AiVoiceInterviewReminderCallsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_INTERVIEW_REMINDER_CALLS_FAQS,
  AI_VOICE_INTERVIEW_REMINDER_CALLS_PATH,
  AI_VOICE_INTERVIEW_REMINDER_CALLS_SEO,
  aiVoiceInterviewReminderCallsMetadata,
} from "@/lib/aiVoiceInterviewReminderCalls";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiVoiceInterviewReminderCallsMetadata();

const schemaName = schemaDisplayName(AI_VOICE_INTERVIEW_REMINDER_CALLS_SEO.title);

export default function AiVoiceInterviewReminderCallsRoutePage() {
  const pageUrl = absoluteUrl(AI_VOICE_INTERVIEW_REMINDER_CALLS_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_VOICE_INTERVIEW_REMINDER_CALLS_SEO.description,
            serviceType: "AI interview reminder calls",
            areaServed: "India",
            availableLanguage: ["en", "hi"],
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "India", item: absoluteUrl("/in/ai-recruiting-agent") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_INTERVIEW_REMINDER_CALLS_FAQS]),
        ]}
      />
      <AiVoiceInterviewReminderCallsPage />
    </>
  );
}
