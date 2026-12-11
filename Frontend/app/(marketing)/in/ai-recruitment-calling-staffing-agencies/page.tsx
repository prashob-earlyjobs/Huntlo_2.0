import type { Metadata } from "next";

import { AiRecruitmentCallingStaffingAgenciesPage } from "@/components/landing/ai-recruitment-calling-staffing-agencies/AiRecruitmentCallingStaffingAgenciesPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_FAQS,
  AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_PATH,
  AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_SEO,
  aiRecruitmentCallingStaffingAgenciesMetadata,
} from "@/lib/aiRecruitmentCallingStaffingAgencies";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitmentCallingStaffingAgenciesMetadata();

const schemaName = schemaDisplayName(AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_SEO.title);

export default function AiRecruitmentCallingStaffingAgenciesRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_SEO.description,
            serviceType: "AI recruitment calling system",
            areaServed: "India",
            availableLanguage: ["en", "hi"],
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "India", item: absoluteUrl("/in/ai-recruiting-agent") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_FAQS]),
        ]}
      />
      <AiRecruitmentCallingStaffingAgenciesPage />
    </>
  );
}
