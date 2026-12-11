import type { Metadata } from "next";

import { AiVoiceCampusFresherHiringPage } from "@/components/landing/ai-voice-campus-fresher-hiring/AiVoiceCampusFresherHiringPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_CAMPUS_FRESHER_HIRING_FAQS,
  AI_VOICE_CAMPUS_FRESHER_HIRING_PATH,
  AI_VOICE_CAMPUS_FRESHER_HIRING_SEO,
  aiVoiceCampusFresherHiringMetadata,
} from "@/lib/aiVoiceCampusFresherHiring";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiVoiceCampusFresherHiringMetadata();

const schemaName = schemaDisplayName(AI_VOICE_CAMPUS_FRESHER_HIRING_SEO.title);

export default function AiVoiceCampusFresherHiringRoutePage() {
  const pageUrl = absoluteUrl(AI_VOICE_CAMPUS_FRESHER_HIRING_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_VOICE_CAMPUS_FRESHER_HIRING_SEO.description,
            serviceType: "AI voice screening for campus freshers",
            areaServed: "India",
            availableLanguage: ["en", "hi"],
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "India", item: absoluteUrl("/in/ai-recruiting-agent") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_CAMPUS_FRESHER_HIRING_FAQS]),
        ]}
      />
      <AiVoiceCampusFresherHiringPage />
    </>
  );
}
