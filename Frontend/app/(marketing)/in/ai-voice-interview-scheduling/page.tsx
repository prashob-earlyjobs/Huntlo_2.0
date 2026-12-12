import type { Metadata } from "next";

import { AiVoiceInterviewSchedulingPage } from "@/components/landing/ai-voice-interview-scheduling/AiVoiceInterviewSchedulingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_VOICE_INTERVIEW_SCHEDULING_PATH,
  aiVoiceInterviewSchedulingMetadata,
} from "@/lib/aiVoiceInterviewScheduling";

export const metadata: Metadata = aiVoiceInterviewSchedulingMetadata();

export default function AiVoiceInterviewSchedulingRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_VOICE_INTERVIEW_SCHEDULING_PATH)} />
      <AiVoiceInterviewSchedulingPage />
    </>
  );
}
