import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_ONBOARDING_AGENT,
  AI_ONBOARDING_AGENT_SEO,
  aiOnboardingAgentMetadata,
  aiOnboardingAgentPageUrl,
} from "@/lib/agents/aiOnboardingAgent";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = aiOnboardingAgentMetadata();

export default function AiOnboardingAgentPage() {
  const pageUrl = aiOnboardingAgentPageUrl();
  const config = AI_ONBOARDING_AGENT;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(AI_ONBOARDING_AGENT_SEO.title),
              description: AI_ONBOARDING_AGENT_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsAiOnboardingAgent,
              aboutName: "AI Onboarding Agent",
              mainEntityName: "Huntlo AI Onboarding Agent",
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
