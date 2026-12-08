import type { Metadata } from "next";

import { InterviewSchedulingPage } from "@/components/landing/interview-scheduling/InterviewSchedulingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  INTERVIEW_SCHEDULING_FAQS,
  INTERVIEW_SCHEDULING_PATH,
  INTERVIEW_SCHEDULING_SEO,
  interviewSchedulingMetadata,
} from "@/lib/interviewScheduling";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = interviewSchedulingMetadata();

export default function InterviewSchedulingRoutePage() {
  const pageUrl = absoluteUrl(INTERVIEW_SCHEDULING_PATH);
  const schemaName = schemaDisplayName(INTERVIEW_SCHEDULING_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: INTERVIEW_SCHEDULING_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...INTERVIEW_SCHEDULING_FAQS]),
        ]}
      />
      <InterviewSchedulingPage />
    </>
  );
}
