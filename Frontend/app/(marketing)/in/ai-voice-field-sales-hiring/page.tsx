import type { Metadata } from "next";

import { AiVoiceFieldSalesHiringPage } from "@/components/landing/ai-voice-field-sales-hiring/AiVoiceFieldSalesHiringPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_FIELD_SALES_HIRING_FAQS,
  AI_VOICE_FIELD_SALES_HIRING_PATH,
  AI_VOICE_FIELD_SALES_HIRING_SEO,
  aiVoiceFieldSalesHiringMetadata,
} from "@/lib/aiVoiceFieldSalesHiring";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiVoiceFieldSalesHiringMetadata();

const schemaName = schemaDisplayName(AI_VOICE_FIELD_SALES_HIRING_SEO.title);

export default function AiVoiceFieldSalesHiringRoutePage() {
  const pageUrl = absoluteUrl(AI_VOICE_FIELD_SALES_HIRING_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_VOICE_FIELD_SALES_HIRING_SEO.description,
            serviceType: "AI voice field sales hiring",
            areaServed: "India",
            availableLanguage: ["en", "hi", "regional languages"],
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "India", item: absoluteUrl("/in/ai-recruiting-agent") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_FIELD_SALES_HIRING_FAQS]),
        ]}
      />
      <AiVoiceFieldSalesHiringPage />
    </>
  );
}