import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  EXIT_INTERVIEW_AGENT,
  EXIT_INTERVIEW_AGENT_SEO,
  exitInterviewAgentMetadata,
  exitInterviewAgentPageUrl,
} from "@/lib/agents/exitInterviewAgent";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = exitInterviewAgentMetadata();

export default function ExitInterviewAgentPage() {
  const pageUrl = exitInterviewAgentPageUrl();
  const config = EXIT_INTERVIEW_AGENT;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(EXIT_INTERVIEW_AGENT_SEO.title),
              description: EXIT_INTERVIEW_AGENT_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsExitInterviewAgent,
              aboutName: "Exit Interview Agent",
              mainEntityName: "Huntlo Exit Interview Agent",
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
