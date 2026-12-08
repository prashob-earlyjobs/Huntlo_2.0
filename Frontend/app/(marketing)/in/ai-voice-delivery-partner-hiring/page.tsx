import type { Metadata } from "next";

import { AiVoiceDeliveryPartnerHiringPage } from "@/components/landing/ai-voice-delivery-partner-hiring/AiVoiceDeliveryPartnerHiringPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_DELIVERY_PARTNER_HIRING_FAQS,
  AI_VOICE_DELIVERY_PARTNER_HIRING_SEO,
  aiVoiceDeliveryPartnerHiringMetadata,
} from "@/lib/aiVoiceDeliveryPartnerHiring";
import { faqPageJsonLd, voiceProductGraphJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = aiVoiceDeliveryPartnerHiringMetadata();

export default function AiVoiceDeliveryPartnerHiringRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/in/ai-voice-delivery-partner-hiring#webpage",
            url: "https://www.huntlo.ai/in/ai-voice-delivery-partner-hiring",
            name: AI_VOICE_DELIVERY_PARTNER_HIRING_SEO.title,
            description: AI_VOICE_DELIVERY_PARTNER_HIRING_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              {
                name: "AI Voice Hiring for Delivery Partners",
                item: "https://www.huntlo.ai/in/ai-voice-delivery-partner-hiring",
              },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_DELIVERY_PARTNER_HIRING_FAQS]),
        ]}
      />
      <AiVoiceDeliveryPartnerHiringPage />
    </>
  );
}
