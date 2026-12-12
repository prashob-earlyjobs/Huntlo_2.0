import type { Metadata } from "next";

import { AiRecruitingAutomationMultiLocationPage } from "@/components/landing/ai-recruiting-automation-multi-location/AiRecruitingAutomationMultiLocationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_AUTOMATION_MULTI_LOCATION_FAQS,
  AI_RECRUITING_AUTOMATION_MULTI_LOCATION_PATH,
  AI_RECRUITING_AUTOMATION_MULTI_LOCATION_SEO,
  aiRecruitingAutomationMultiLocationMetadata,
} from "@/lib/aiRecruitingAutomationMultiLocation";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitingAutomationMultiLocationMetadata();

export default function AiRecruitingAutomationMultiLocationRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITING_AUTOMATION_MULTI_LOCATION_PATH);
  const schemaName = schemaDisplayName(AI_RECRUITING_AUTOMATION_MULTI_LOCATION_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITING_AUTOMATION_MULTI_LOCATION_SEO.description,
            serviceType: "recruiting automation for multi-location hiring",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITING_AUTOMATION_MULTI_LOCATION_FAQS]),
        ]}
      />
      <AiRecruitingAutomationMultiLocationPage />
    </>
  );
}
