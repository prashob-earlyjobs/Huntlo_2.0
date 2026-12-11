import type { Metadata } from "next";

import { AiRecruitmentCallManagementPage } from "@/components/landing/ai-recruitment-call-management/AiRecruitmentCallManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_RECRUITMENT_CALL_MANAGEMENT_PATH,
  aiRecruitmentCallManagementMetadata,
} from "@/lib/aiRecruitmentCallManagement";

export const metadata: Metadata = aiRecruitmentCallManagementMetadata();

export default function AiRecruitmentCallManagementRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_RECRUITMENT_CALL_MANAGEMENT_PATH)} />
      <AiRecruitmentCallManagementPage />
    </>
  );
}
