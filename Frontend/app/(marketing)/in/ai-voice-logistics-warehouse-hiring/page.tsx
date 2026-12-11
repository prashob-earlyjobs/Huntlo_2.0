import type { Metadata } from "next";

import { AiVoiceRecruitmentLogisticsWarehousePage } from "@/components/landing/ai-voice-recruitment-logistics-warehouse-hiring/AiVoiceRecruitmentLogisticsWarehousePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_PATH,
  aiVoiceLogisticsWarehouseHiringMetadata,
} from "@/lib/aiVoiceRecruitmentLogisticsWarehouse";

export const metadata: Metadata = aiVoiceLogisticsWarehouseHiringMetadata();

export default function AiVoiceLogisticsWarehouseHiringRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_PATH)} />
      <AiVoiceRecruitmentLogisticsWarehousePage />
    </>
  );
}
