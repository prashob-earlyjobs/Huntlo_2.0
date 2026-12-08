import type { Metadata } from "next";

import { AiRecruitmentAutomationRpoPage } from "@/components/landing/ai-recruitment-automation-rpo/AiRecruitmentAutomationRpoPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITMENT_AUTOMATION_RPO_FAQS,
  AI_RECRUITMENT_AUTOMATION_RPO_PATH,
  AI_RECRUITMENT_AUTOMATION_RPO_SEO,
  aiRecruitmentAutomationRpoMetadata,
} from "@/lib/aiRecruitmentAutomationRpo";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitmentAutomationRpoMetadata();

export default function AiRecruitmentAutomationRpoRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITMENT_AUTOMATION_RPO_PATH);
  const schemaName = schemaDisplayName(AI_RECRUITMENT_AUTOMATION_RPO_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITMENT_AUTOMATION_RPO_SEO.description,
            serviceType: "recruitment automation for RPO",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITMENT_AUTOMATION_RPO_FAQS]),
        ]}
      />
      <AiRecruitmentAutomationRpoPage />
    </>
  );
}