import type { Metadata } from "next";

import { AiRecruitingAutomationManufacturingPage } from "@/components/landing/ai-recruiting-automation-manufacturing/AiRecruitingAutomationManufacturingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_AUTOMATION_MANUFACTURING_FAQS,
  AI_RECRUITING_AUTOMATION_MANUFACTURING_PATH,
  AI_RECRUITING_AUTOMATION_MANUFACTURING_SEO,
  aiRecruitingAutomationManufacturingMetadata,
} from "@/lib/aiRecruitingAutomationManufacturing";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitingAutomationManufacturingMetadata();

const schemaName = schemaDisplayName(AI_RECRUITING_AUTOMATION_MANUFACTURING_SEO.title);

export default function AiRecruitingAutomationManufacturingRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITING_AUTOMATION_MANUFACTURING_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITING_AUTOMATION_MANUFACTURING_SEO.description,
            serviceType: "recruiting automation for manufacturing",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITING_AUTOMATION_MANUFACTURING_FAQS]),
        ]}
      />
      <AiRecruitingAutomationManufacturingPage />
    </>
  );
}