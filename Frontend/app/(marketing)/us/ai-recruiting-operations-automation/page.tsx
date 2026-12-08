import type { Metadata } from "next";

import { AiRecruitingOperationsAutomationPage } from "@/components/landing/ai-recruiting-operations-automation/AiRecruitingOperationsAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_OPERATIONS_AUTOMATION_FAQS,
  AI_RECRUITING_OPERATIONS_AUTOMATION_PATH,
  AI_RECRUITING_OPERATIONS_AUTOMATION_SEO,
  aiRecruitingOperationsAutomationMetadata,
} from "@/lib/aiRecruitingOperationsAutomation";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitingOperationsAutomationMetadata();

const schemaName = schemaDisplayName(AI_RECRUITING_OPERATIONS_AUTOMATION_SEO.title);

export default function AiRecruitingOperationsAutomationRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITING_OPERATIONS_AUTOMATION_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITING_OPERATIONS_AUTOMATION_SEO.description,
            serviceType: "recruiting operations automation",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITING_OPERATIONS_AUTOMATION_FAQS]),
        ]}
      />
      <AiRecruitingOperationsAutomationPage />
    </>
  );
}