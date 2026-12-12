import type { Metadata } from "next";

import { AiVoiceRetailFrontlineHiringPage } from "@/components/landing/ai-voice-retail-frontline-hiring/AiVoiceRetailFrontlineHiringPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_RETAIL_FRONTLINE_HIRING_FAQS,
  AI_VOICE_RETAIL_FRONTLINE_HIRING_PATH,
  AI_VOICE_RETAIL_FRONTLINE_HIRING_SEO,
  aiVoiceRetailFrontlineHiringMetadata,
} from "@/lib/aiVoiceRetailFrontlineHiring";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiVoiceRetailFrontlineHiringMetadata();

const schemaName = schemaDisplayName(AI_VOICE_RETAIL_FRONTLINE_HIRING_SEO.title);

export default function AiVoiceRetailFrontlineHiringRoutePage() {
  const pageUrl = absoluteUrl(AI_VOICE_RETAIL_FRONTLINE_HIRING_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_VOICE_RETAIL_FRONTLINE_HIRING_SEO.description,
            serviceType: "AI voice screening for retail frontline",
            areaServed: "India",
            availableLanguage: ["en", "hi", "regional languages"],
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "India", item: absoluteUrl("/in/ai-recruiting-agent") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_RETAIL_FRONTLINE_HIRING_FAQS]),
        ]}
      />
      <AiVoiceRetailFrontlineHiringPage />
    </>
  );
}
