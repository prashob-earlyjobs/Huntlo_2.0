import type { Metadata } from "next";

import { AiVoiceDeliveryPartnerHiringPage } from "@/components/landing/ai-voice-delivery-partner-hiring/AiVoiceDeliveryPartnerHiringPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_DELIVERY_PARTNER_HIRING_FAQS,
  AI_VOICE_DELIVERY_PARTNER_HIRING_SEO,
  aiVoiceDeliveryPartnerHiringMetadata,
} from "@/lib/aiVoiceDeliveryPartnerHiring";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = aiVoiceDeliveryPartnerHiringMetadata();

const schemaName = schemaDisplayName(AI_VOICE_DELIVERY_PARTNER_HIRING_SEO.title);

export default function AiVoiceDeliveryPartnerHiringRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/in/ai-voice-delivery-partner-hiring#webpage",
            url: "https://www.huntlo.ai/in/ai-voice-delivery-partner-hiring",
            name: schemaName,
            description: AI_VOICE_DELIVERY_PARTNER_HIRING_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              {
                name: schemaName,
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
