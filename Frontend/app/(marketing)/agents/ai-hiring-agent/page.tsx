import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_HIRING_AGENT,
  AI_HIRING_AGENT_SEO,
  aiHiringAgentMetadata,
  aiHiringAgentPageUrl,
} from "@/lib/agents/aiHiringAgent";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = aiHiringAgentMetadata();

export default function AiHiringAgentPage() {
  const pageUrl = aiHiringAgentPageUrl();
  const config = AI_HIRING_AGENT;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(AI_HIRING_AGENT_SEO.title),
              description: AI_HIRING_AGENT_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsAiHiringAgent,
              aboutName: "AI Hiring Agent",
              mainEntityName: "Huntlo AI Hiring Agent",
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
