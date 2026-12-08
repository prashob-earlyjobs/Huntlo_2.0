import type { Metadata } from "next";

import { AiRecruitingAutomationRetailPage } from "@/components/landing/ai-recruiting-automation-retail/AiRecruitingAutomationRetailPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_AUTOMATION_RETAIL_FAQS,
  AI_RECRUITING_AUTOMATION_RETAIL_PATH,
  AI_RECRUITING_AUTOMATION_RETAIL_SEO,
  aiRecruitingAutomationRetailMetadata,
} from "@/lib/aiRecruitingAutomationRetail";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitingAutomationRetailMetadata();

export default function AiRecruitingAutomationRetailRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITING_AUTOMATION_RETAIL_PATH);
  const schemaName = schemaDisplayName(AI_RECRUITING_AUTOMATION_RETAIL_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITING_AUTOMATION_RETAIL_SEO.description,
            serviceType: "recruiting automation for retail",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITING_AUTOMATION_RETAIL_FAQS]),
        ]}
      />
      <AiRecruitingAutomationRetailPage />
    </>
  );
}