import type { Metadata } from "next";

import { WorkflowOrchestrationPage } from "@/components/landing/workflow-orchestration/WorkflowOrchestrationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  WORKFLOW_ORCHESTRATION_FAQS,
  WORKFLOW_ORCHESTRATION_PATH,
  WORKFLOW_ORCHESTRATION_SEO,
  workflowOrchestrationMetadata,
} from "@/lib/workflowOrchestration";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = workflowOrchestrationMetadata();

export default function WorkflowOrchestrationRoutePage() {
  const pageUrl = absoluteUrl(WORKFLOW_ORCHESTRATION_PATH);
  const schemaName = schemaDisplayName(WORKFLOW_ORCHESTRATION_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: WORKFLOW_ORCHESTRATION_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...WORKFLOW_ORCHESTRATION_FAQS]),
        ]}
      />
      <WorkflowOrchestrationPage />
    </>
  );
}