import type { Metadata } from "next";

import { AiInterviewSchedulingAutomationPage } from "@/components/landing/ai-interview-scheduling-automation/AiInterviewSchedulingAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_INTERVIEW_SCHEDULING_AUTOMATION_FAQS,
  AI_INTERVIEW_SCHEDULING_AUTOMATION_PATH,
  AI_INTERVIEW_SCHEDULING_AUTOMATION_SEO,
  aiInterviewSchedulingAutomationMetadata,
} from "@/lib/aiInterviewSchedulingAutomation";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiInterviewSchedulingAutomationMetadata();

export default function AiInterviewSchedulingAutomationRoutePage() {
  const pageUrl = absoluteUrl(AI_INTERVIEW_SCHEDULING_AUTOMATION_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(AI_INTERVIEW_SCHEDULING_AUTOMATION_SEO.title),
            description: AI_INTERVIEW_SCHEDULING_AUTOMATION_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "AI Interview Scheduling", item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_INTERVIEW_SCHEDULING_AUTOMATION_FAQS]),
        ]}
      />
      <AiInterviewSchedulingAutomationPage />
    </>
  );
}