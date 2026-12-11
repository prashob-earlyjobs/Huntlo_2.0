import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  INTERVIEW_SCHEDULING_AGENT,
  INTERVIEW_SCHEDULING_AGENT_SEO,
  interviewSchedulingAgentMetadata,
  interviewSchedulingAgentPageUrl,
} from "@/lib/agents/interviewSchedulingAgent";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = interviewSchedulingAgentMetadata();

export default function InterviewSchedulingAgentPage() {
  const pageUrl = interviewSchedulingAgentPageUrl();
  const config = INTERVIEW_SCHEDULING_AGENT;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(INTERVIEW_SCHEDULING_AGENT_SEO.title),
              description: INTERVIEW_SCHEDULING_AGENT_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsInterviewSchedulingAgent,
              aboutName: "Interview Scheduling Agent",
              mainEntityName: "Huntlo Interview Scheduling Agent",
            }),
            breadcrumbJsonLd(
              config.breadcrumbs.map((item) => ({
                name: item.name,
                href: item.href,
              }))
            ),
            faqPageJsonLd([...config.faqs]),
          ]}
      />
      <ScreeningWorkflowPage config={config} />
    </>
  );
}
