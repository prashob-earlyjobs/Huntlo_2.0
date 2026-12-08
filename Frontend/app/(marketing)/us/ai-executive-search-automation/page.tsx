import type { Metadata } from "next";

import { AiExecutiveSearchAutomationPage } from "@/components/landing/ai-executive-search-automation/AiExecutiveSearchAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_EXECUTIVE_SEARCH_AUTOMATION_FAQS,
  AI_EXECUTIVE_SEARCH_AUTOMATION_PATH,
  AI_EXECUTIVE_SEARCH_AUTOMATION_SEO,
  aiExecutiveSearchAutomationMetadata,
} from "@/lib/aiExecutiveSearchAutomation";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiExecutiveSearchAutomationMetadata();

const schemaName = schemaDisplayName(AI_EXECUTIVE_SEARCH_AUTOMATION_SEO.title);

export default function AiExecutiveSearchAutomationRoutePage() {
  const pageUrl = absoluteUrl(AI_EXECUTIVE_SEARCH_AUTOMATION_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_EXECUTIVE_SEARCH_AUTOMATION_SEO.description,
            serviceType: "executive search automation",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_EXECUTIVE_SEARCH_AUTOMATION_FAQS]),
        ]}
      />
      <AiExecutiveSearchAutomationPage />
    </>
  );
}