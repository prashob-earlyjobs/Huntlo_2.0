import type { Metadata } from "next";

import { AiVoiceInterviewReminderCallsPage } from "@/components/landing/ai-voice-interview-reminder-calls/AiVoiceInterviewReminderCallsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_VOICE_INTERVIEW_REMINDER_CALLS_PATH,
  aiVoiceInterviewReminderCallsMetadata,
} from "@/lib/aiVoiceInterviewReminderCalls";

export const metadata: Metadata = aiVoiceInterviewReminderCallsMetadata();

export default function AiVoiceInterviewReminderCallsRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_VOICE_INTERVIEW_REMINDER_CALLS_PATH)} />
      <AiVoiceInterviewReminderCallsPage />
    </>
  );
}
