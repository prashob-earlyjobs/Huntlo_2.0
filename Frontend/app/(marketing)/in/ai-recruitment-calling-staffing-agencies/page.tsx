import type { Metadata } from "next";

import { AiRecruitmentCallingStaffingAgenciesPage } from "@/components/landing/ai-recruitment-calling-staffing-agencies/AiRecruitmentCallingStaffingAgenciesPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_PATH,
  aiRecruitmentCallingStaffingAgenciesMetadata,
} from "@/lib/aiRecruitmentCallingStaffingAgencies";

export const metadata: Metadata = aiRecruitmentCallingStaffingAgenciesMetadata();

export default function AiRecruitmentCallingStaffingAgenciesRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_PATH)} />
      <AiRecruitmentCallingStaffingAgenciesPage />
    </>
  );
}
