import type { Metadata } from "next";

import { RecruitingWorkflowAutomationPage } from "@/components/landing/recruiting-workflow-automation/RecruitingWorkflowAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  RECRUITING_WORKFLOW_AUTOMATION_FAQS,
  recruitingWorkflowAutomationMetadata,
} from "@/lib/recruitingWorkflowAutomation";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { RECRUITING_WORKFLOW_AUTOMATION_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = recruitingWorkflowAutomationMetadata();

export default function RecruitingWorkflowAutomationRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          RECRUITING_WORKFLOW_AUTOMATION_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...RECRUITING_WORKFLOW_AUTOMATION_FAQS]),
        ]}
      />
      <RecruitingWorkflowAutomationPage />
    </>
  );
}