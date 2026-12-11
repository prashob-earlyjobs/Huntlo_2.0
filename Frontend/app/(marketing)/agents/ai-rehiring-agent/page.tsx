import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_REHIRING_AGENT,
  AI_REHIRING_AGENT_SEO,
  aiRehiringAgentMetadata,
  aiRehiringAgentPageUrl,
} from "@/lib/agents/aiRehiringAgent";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRehiringAgentMetadata();

export default function AiRehiringAgentPage() {
  const pageUrl = aiRehiringAgentPageUrl();
  const config = AI_REHIRING_AGENT;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(AI_REHIRING_AGENT_SEO.title),
              description: AI_REHIRING_AGENT_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsAiRehiringAgent,
              aboutName: "AI Rehiring Agent",
              mainEntityName: "Huntlo AI Rehiring Agent",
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
