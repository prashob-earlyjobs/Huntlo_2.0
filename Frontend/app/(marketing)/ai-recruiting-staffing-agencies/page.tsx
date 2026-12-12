import type { Metadata } from "next";

import { AiRecruitingStaffingAgenciesPage } from "@/components/landing/ai-recruiting-staffing-agencies/AiRecruitingStaffingAgenciesPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_STAFFING_AGENCIES_FAQS,
  AI_RECRUITING_STAFFING_AGENCIES_PATH,
  AI_RECRUITING_STAFFING_AGENCIES_SEO,
  aiRecruitingStaffingAgenciesMetadata,
} from "@/lib/aiRecruitingStaffingAgencies";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitingStaffingAgenciesMetadata();

const schemaName = schemaDisplayName(AI_RECRUITING_STAFFING_AGENCIES_SEO.title);

export default function AiRecruitingStaffingAgenciesRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITING_STAFFING_AGENCIES_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITING_STAFFING_AGENCIES_SEO.description,
            serviceType: "AI recruiting software for staffing agencies",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITING_STAFFING_AGENCIES_FAQS]),
        ]}
      />
      <AiRecruitingStaffingAgenciesPage />
    </>
  );
}
