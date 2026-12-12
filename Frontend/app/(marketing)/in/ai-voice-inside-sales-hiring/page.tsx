import type { Metadata } from "next";

import { AiVoiceInsideSalesHiringPage } from "@/components/landing/ai-voice-inside-sales-hiring/AiVoiceInsideSalesHiringPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_INSIDE_SALES_HIRING_FAQS,
  aiVoiceInsideSalesHiringMetadata,
} from "@/lib/aiVoiceInsideSalesHiring";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { IN_AI_VOICE_INSIDE_SALES_HIRING_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiVoiceInsideSalesHiringMetadata();

export default function AiVoiceInsideSalesHiringRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          IN_AI_VOICE_INSIDE_SALES_HIRING_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...AI_VOICE_INSIDE_SALES_HIRING_FAQS]),
        ]}
      />
      <AiVoiceInsideSalesHiringPage />
    </>
  );
}