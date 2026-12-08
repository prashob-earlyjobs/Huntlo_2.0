import type { Metadata } from "next";

import { InterviewOrchestrationPage } from "@/components/landing/interview-orchestration/InterviewOrchestrationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  INTERVIEW_ORCHESTRATION_FAQS,
  INTERVIEW_ORCHESTRATION_PATH,
  INTERVIEW_ORCHESTRATION_SEO,
  interviewOrchestrationMetadata,
} from "@/lib/interviewOrchestration";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = interviewOrchestrationMetadata();

export default function InterviewOrchestrationRoutePage() {
  const pageUrl = absoluteUrl(INTERVIEW_ORCHESTRATION_PATH);
  const schemaName = schemaDisplayName(INTERVIEW_ORCHESTRATION_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: INTERVIEW_ORCHESTRATION_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...INTERVIEW_ORCHESTRATION_FAQS]),
        ]}
      />
      <InterviewOrchestrationPage />
    </>
  );
}