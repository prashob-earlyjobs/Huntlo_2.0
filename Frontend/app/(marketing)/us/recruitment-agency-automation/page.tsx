import type { Metadata } from "next";

import { RecruitmentAgencyAutomationPage } from "@/components/landing/recruitment-agency-automation/RecruitmentAgencyAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  RECRUITMENT_AGENCY_AUTOMATION_FAQS,
  RECRUITMENT_AGENCY_AUTOMATION_PATH,
  RECRUITMENT_AGENCY_AUTOMATION_SEO,
  RecruitmentAgencyAutomationMetadata,
} from "@/lib/recruitmentAgencyAutomation";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = RecruitmentAgencyAutomationMetadata();

export default function RecruitmentAgencyAutomationRoutePage() {
  const pageUrl = absoluteUrl(RECRUITMENT_AGENCY_AUTOMATION_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(RECRUITMENT_AGENCY_AUTOMATION_SEO.title),
            description: RECRUITMENT_AGENCY_AUTOMATION_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "Recruitment Agency Automation", item: pageUrl },
            ],
          }),
          faqPageJsonLd([...RECRUITMENT_AGENCY_AUTOMATION_FAQS]),
        ]}
      />
      <RecruitmentAgencyAutomationPage />
    </>
  );
}