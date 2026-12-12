import type { Metadata } from "next";

import { AiRecruitingAutomationHealthcareStaffingPage } from "@/components/landing/ai-recruiting-automation-healthcare-staffing/AiRecruitingAutomationHealthcareStaffingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_AUTOMATION_HEALTHCARE_STAFFING_FAQS,
  AI_RECRUITING_AUTOMATION_HEALTHCARE_STAFFING_PATH,
  AI_RECRUITING_AUTOMATION_HEALTHCARE_STAFFING_SEO,
  aiRecruitingAutomationHealthcareStaffingMetadata,
} from "@/lib/aiRecruitingAutomationHealthcareStaffing";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitingAutomationHealthcareStaffingMetadata();

export default function AiRecruitingAutomationHealthcareStaffingRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITING_AUTOMATION_HEALTHCARE_STAFFING_PATH);
  const schemaName = schemaDisplayName(AI_RECRUITING_AUTOMATION_HEALTHCARE_STAFFING_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITING_AUTOMATION_HEALTHCARE_STAFFING_SEO.description,
            serviceType: "recruiting automation for healthcare staffing",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITING_AUTOMATION_HEALTHCARE_STAFFING_FAQS]),
        ]}
      />
      <AiRecruitingAutomationHealthcareStaffingPage />
    </>
  );
}
