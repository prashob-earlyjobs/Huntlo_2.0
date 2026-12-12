import type { Metadata } from "next";

import { RecruitmentAgencyAutomationPage } from "@/components/landing/recruitment-agency-automation/RecruitmentAgencyAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  RECRUITMENT_AGENCY_AUTOMATION_PATH,
  RecruitmentAgencyAutomationMetadata,
} from "@/lib/recruitmentAgencyAutomation";

export const metadata: Metadata = RecruitmentAgencyAutomationMetadata();

export default function RecruitmentAgencyAutomationRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(RECRUITMENT_AGENCY_AUTOMATION_PATH)} />
      <RecruitmentAgencyAutomationPage />
    </>
  );
}