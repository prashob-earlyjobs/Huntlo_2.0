import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_SURVEY_AGENT,
  AI_SURVEY_AGENT_SEO,
  aiSurveyAgentMetadata,
  aiSurveyAgentPageUrl,
} from "@/lib/agents/aiSurveyAgent";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = aiSurveyAgentMetadata();

export default function AiSurveyAgentPage() {
  const pageUrl = aiSurveyAgentPageUrl();
  const config = AI_SURVEY_AGENT;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(AI_SURVEY_AGENT_SEO.title),
              description: AI_SURVEY_AGENT_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsAiSurveyAgent,
              aboutName: "AI Survey Agent",
              mainEntityName: "Huntlo AI Survey Agent",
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
