import type { Metadata } from "next";

import { AiRecruitingWorkflowOrchestrationPage } from "@/components/landing/ai-recruiting-workflow-orchestration/AiRecruitingWorkflowOrchestrationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_WORKFLOW_ORCHESTRATION_FAQS,
  AI_RECRUITING_WORKFLOW_ORCHESTRATION_PATH,
  AI_RECRUITING_WORKFLOW_ORCHESTRATION_SEO,
  aiRecruitingWorkflowOrchestrationMetadata,
} from "@/lib/aiRecruitingWorkflowOrchestration";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitingWorkflowOrchestrationMetadata();

export default function AiRecruitingWorkflowOrchestrationRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITING_WORKFLOW_ORCHESTRATION_PATH);
  const schemaName = schemaDisplayName(AI_RECRUITING_WORKFLOW_ORCHESTRATION_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITING_WORKFLOW_ORCHESTRATION_SEO.description,
            serviceType: "recruiting workflow orchestration",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITING_WORKFLOW_ORCHESTRATION_FAQS]),
        ]}
      />
      <AiRecruitingWorkflowOrchestrationPage />
    </>
  );
}