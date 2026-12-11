import type { Metadata } from "next";

import { AiVoiceDeliveryPartnerHiringPage } from "@/components/landing/ai-voice-delivery-partner-hiring/AiVoiceDeliveryPartnerHiringPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_DELIVERY_PARTNER_HIRING_FAQS,
  aiVoiceDeliveryPartnerHiringMetadata,
} from "@/lib/aiVoiceDeliveryPartnerHiring";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { IN_AI_VOICE_DELIVERY_PARTNER_HIRING_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiVoiceDeliveryPartnerHiringMetadata();

export default function AiVoiceDeliveryPartnerHiringRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          IN_AI_VOICE_DELIVERY_PARTNER_HIRING_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...AI_VOICE_DELIVERY_PARTNER_HIRING_FAQS]),
        ]}
      />
      <AiVoiceDeliveryPartnerHiringPage />
    </>
  );
}
