import type { Metadata } from "next";

import { AiRecruitmentCallManagementPage } from "@/components/landing/ai-recruitment-call-management/AiRecruitmentCallManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITMENT_CALL_MANAGEMENT_FAQS,
  AI_RECRUITMENT_CALL_MANAGEMENT_PATH,
  AI_RECRUITMENT_CALL_MANAGEMENT_SEO,
  aiRecruitmentCallManagementMetadata,
} from "@/lib/aiRecruitmentCallManagement";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitmentCallManagementMetadata();

const schemaName = schemaDisplayName(AI_RECRUITMENT_CALL_MANAGEMENT_SEO.title);

export default function AiRecruitmentCallManagementRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITMENT_CALL_MANAGEMENT_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITMENT_CALL_MANAGEMENT_SEO.description,
            serviceType: "AI recruitment call management system",
            areaServed: "India",
            availableLanguage: ["en", "hi"],
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "India", item: absoluteUrl("/in/ai-recruiting-agent") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITMENT_CALL_MANAGEMENT_FAQS]),
        ]}
      />
      <AiRecruitmentCallManagementPage />
    </>
  );
}
