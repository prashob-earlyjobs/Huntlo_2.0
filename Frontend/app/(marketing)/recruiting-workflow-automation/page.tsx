import type { Metadata } from "next";

import { RecruitingWorkflowAutomationPage } from "@/components/landing/recruiting-workflow-automation/RecruitingWorkflowAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  RECRUITING_WORKFLOW_AUTOMATION_FAQS,
  RECRUITING_WORKFLOW_AUTOMATION_PATH,
  RECRUITING_WORKFLOW_AUTOMATION_SEO,
  recruitingWorkflowAutomationMetadata,
} from "@/lib/recruitingWorkflowAutomation";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = recruitingWorkflowAutomationMetadata();

export default function RecruitingWorkflowAutomationRoutePage() {
  const pageUrl = absoluteUrl(RECRUITING_WORKFLOW_AUTOMATION_PATH);
  const schemaName = schemaDisplayName(RECRUITING_WORKFLOW_AUTOMATION_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: RECRUITING_WORKFLOW_AUTOMATION_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...RECRUITING_WORKFLOW_AUTOMATION_FAQS]),
        ]}
      />
      <RecruitingWorkflowAutomationPage />
    </>
  );
}