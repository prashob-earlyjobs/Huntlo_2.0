import type { Metadata } from "next";

import { AiVoiceFieldSalesHiringPage } from "@/components/landing/ai-voice-field-sales-hiring/AiVoiceFieldSalesHiringPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_FIELD_SALES_HIRING_FAQS,
  aiVoiceFieldSalesHiringMetadata,
} from "@/lib/aiVoiceFieldSalesHiring";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { IN_AI_VOICE_FIELD_SALES_HIRING_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiVoiceFieldSalesHiringMetadata();

export default function AiVoiceFieldSalesHiringRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          IN_AI_VOICE_FIELD_SALES_HIRING_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...AI_VOICE_FIELD_SALES_HIRING_FAQS]),
        ]}
      />
      <AiVoiceFieldSalesHiringPage />
    </>
  );
}