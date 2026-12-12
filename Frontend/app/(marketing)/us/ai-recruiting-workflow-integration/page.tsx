import type { Metadata } from "next";

import { AiRecruitingWorkflowIntegrationPage } from "@/components/landing/ai-recruiting-workflow-integration/AiRecruitingWorkflowIntegrationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_WORKFLOW_INTEGRATION_FAQS,
  AI_RECRUITING_WORKFLOW_INTEGRATION_PATH,
  AI_RECRUITING_WORKFLOW_INTEGRATION_SEO,
  aiRecruitingWorkflowIntegrationMetadata,
} from "@/lib/aiRecruitingWorkflowIntegration";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitingWorkflowIntegrationMetadata();

export default function AiRecruitingWorkflowIntegrationRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITING_WORKFLOW_INTEGRATION_PATH);
  const schemaName = schemaDisplayName(AI_RECRUITING_WORKFLOW_INTEGRATION_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITING_WORKFLOW_INTEGRATION_SEO.description,
            serviceType: "recruiting workflow integration",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITING_WORKFLOW_INTEGRATION_FAQS]),
        ]}
      />
      <AiRecruitingWorkflowIntegrationPage />
    </>
  );
}
