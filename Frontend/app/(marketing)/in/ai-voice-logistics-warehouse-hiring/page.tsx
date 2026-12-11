import type { Metadata } from "next";

import { AiVoiceRecruitmentLogisticsWarehousePage } from "@/components/landing/ai-voice-recruitment-logistics-warehouse-hiring/AiVoiceRecruitmentLogisticsWarehousePage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_FAQS,
  AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_PATH,
  AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_SEO,
  aiVoiceLogisticsWarehouseHiringMetadata,
} from "@/lib/aiVoiceRecruitmentLogisticsWarehouse";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiVoiceLogisticsWarehouseHiringMetadata();

const schemaName = schemaDisplayName(AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_SEO.title);

export default function AiVoiceLogisticsWarehouseHiringRoutePage() {
  const pageUrl = absoluteUrl(AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_SEO.description,
            serviceType: "AI voice screening for logistics and warehouse",
            areaServed: "India",
            availableLanguage: ["en", "hi"],
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "India", item: absoluteUrl("/in/ai-recruiting-agent") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_FAQS]),
        ]}
      />
      <AiVoiceRecruitmentLogisticsWarehousePage />
    </>
  );
}
