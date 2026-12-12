import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_INTERVIEWS,
  AI_VOICE_INTERVIEWS_SEO,
  aiVoiceInterviewsMetadata,
  aiVoiceInterviewsPageUrl,
} from "@/lib/agents/aiVoiceInterviews";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = aiVoiceInterviewsMetadata();

export default function AiVoiceInterviewsPage() {
  const pageUrl = aiVoiceInterviewsPageUrl();
  const config = AI_VOICE_INTERVIEWS;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(AI_VOICE_INTERVIEWS_SEO.title),
              description: AI_VOICE_INTERVIEWS_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsAiVoiceInterviews,
              aboutName: "AI Voice Interviews",
              mainEntityName: "Huntlo AI Voice Interviews",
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
