import type { Metadata } from "next";

import { AiInterviewWorkflowAutomationPage } from "@/components/landing/ai-interview-workflow-automation/AiInterviewWorkflowAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_INTERVIEW_WORKFLOW_AUTOMATION_FAQS,
  AI_INTERVIEW_WORKFLOW_AUTOMATION_PATH,
  AI_INTERVIEW_WORKFLOW_AUTOMATION_SEO,
  aiInterviewWorkflowAutomationMetadata,
} from "@/lib/aiInterviewWorkflowAutomation";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiInterviewWorkflowAutomationMetadata();

const schemaName = schemaDisplayName(AI_INTERVIEW_WORKFLOW_AUTOMATION_SEO.title);

export default function AiInterviewWorkflowAutomationRoutePage() {
  const pageUrl = absoluteUrl(AI_INTERVIEW_WORKFLOW_AUTOMATION_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_INTERVIEW_WORKFLOW_AUTOMATION_SEO.description,
            serviceType: "interview workflow automation",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_INTERVIEW_WORKFLOW_AUTOMATION_FAQS]),
        ]}
      />
      <AiInterviewWorkflowAutomationPage />
    </>
  );
}