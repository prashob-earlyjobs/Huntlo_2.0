import type { Metadata } from "next";

import { AiScreeningAgentWorkflowPage } from "@/components/landing/agents/ai-screening-agent/AiScreeningAgentWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_SCREENING_AGENT_WORKFLOW_BREADCRUMBS,
  AI_SCREENING_AGENT_WORKFLOW_FAQS,
  AI_SCREENING_AGENT_WORKFLOW_SEO,
  aiScreeningAgentWorkflowMetadata,
  aiScreeningAgentWorkflowPageUrl,
} from "@/lib/agents/aiScreeningAgentWorkflow";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = aiScreeningAgentWorkflowMetadata();

export default function AgentsAiScreeningAgentPage() {
  const pageUrl = aiScreeningAgentWorkflowPageUrl();

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(AI_SCREENING_AGENT_WORKFLOW_SEO.title),
              description: AI_SCREENING_AGENT_WORKFLOW_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsAiScreeningAgent,
              aboutName: "AI Screening Agent",
              mainEntityName: "Huntlo AI Screening Agent",
            }),
            breadcrumbJsonLd(
              AI_SCREENING_AGENT_WORKFLOW_BREADCRUMBS.map((item) => ({
                name: item.name,
                href: item.href,
              }))
            ),
            faqPageJsonLd([...AI_SCREENING_AGENT_WORKFLOW_FAQS]),
          ]}
      />
      <AiScreeningAgentWorkflowPage />
    </>
  );
}
