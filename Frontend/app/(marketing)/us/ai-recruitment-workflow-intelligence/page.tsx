import type { Metadata } from "next";

import { AiRecruitmentWorkflowIntelligencePage } from "@/components/landing/ai-recruitment-workflow-intelligence/AiRecruitmentWorkflowIntelligencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITMENT_WORKFLOW_INTELLIGENCE_FAQS,
  AI_RECRUITMENT_WORKFLOW_INTELLIGENCE_PATH,
  AI_RECRUITMENT_WORKFLOW_INTELLIGENCE_SEO,
  aiRecruitmentWorkflowIntelligenceMetadata,
} from "@/lib/aiRecruitmentWorkflowIntelligence";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitmentWorkflowIntelligenceMetadata();

const schemaName = schemaDisplayName(AI_RECRUITMENT_WORKFLOW_INTELLIGENCE_SEO.title);

export default function AiRecruitmentWorkflowIntelligenceRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITMENT_WORKFLOW_INTELLIGENCE_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITMENT_WORKFLOW_INTELLIGENCE_SEO.description,
            serviceType: "recruitment workflow intelligence",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITMENT_WORKFLOW_INTELLIGENCE_FAQS]),
        ]}
      />
      <AiRecruitmentWorkflowIntelligencePage />
    </>
  );
}