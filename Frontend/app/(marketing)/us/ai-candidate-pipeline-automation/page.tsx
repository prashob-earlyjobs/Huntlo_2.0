import type { Metadata } from "next";

import { AiCandidatePipelineAutomationPage } from "@/components/landing/ai-candidate-pipeline-automation/AiCandidatePipelineAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_CANDIDATE_PIPELINE_AUTOMATION_FAQS,
  AI_CANDIDATE_PIPELINE_AUTOMATION_PATH,
  AI_CANDIDATE_PIPELINE_AUTOMATION_SEO,
  aiCandidatePipelineAutomationMetadata,
} from "@/lib/aiCandidatePipelineAutomation";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiCandidatePipelineAutomationMetadata();

const schemaName = schemaDisplayName(AI_CANDIDATE_PIPELINE_AUTOMATION_SEO.title);

export default function AiCandidatePipelineAutomationRoutePage() {
  const pageUrl = absoluteUrl(AI_CANDIDATE_PIPELINE_AUTOMATION_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_CANDIDATE_PIPELINE_AUTOMATION_SEO.description,
            serviceType: "candidate pipeline automation",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_CANDIDATE_PIPELINE_AUTOMATION_FAQS]),
        ]}
      />
      <AiCandidatePipelineAutomationPage />
    </>
  );
}