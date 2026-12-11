import type { Metadata } from "next";

import { AiScreeningAgentWorkflowPage } from "@/components/landing/agents/ai-screening-agent/AiScreeningAgentWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_SCREENING_AGENT_WORKFLOW_FAQS,
  AI_SCREENING_AGENT_WORKFLOW_SEO,
  aiScreeningAgentWorkflowMetadata,
} from "@/lib/agents/aiScreeningAgentWorkflow";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = aiScreeningAgentWorkflowMetadata();

const AI_SCREENING_PAGE_URL = "https://www.huntlo.ai/solutions/ai-screening";
const schemaName = schemaDisplayName(AI_SCREENING_AGENT_WORKFLOW_SEO.title);

export default function SolutionsAiScreeningPage() {
  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${AI_SCREENING_PAGE_URL}#webpage`,
            url: AI_SCREENING_PAGE_URL,
            name: schemaName,
            description: AI_SCREENING_AGENT_WORKFLOW_SEO.description,
            serviceType: "AI screening solutions with voice calls",
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "Solutions", item: "https://www.huntlo.ai/solutions/ai-hiring-agents" },
              {
                name: "AI Hiring Agents",
                item: "https://www.huntlo.ai/solutions/ai-hiring-agents",
              },
              {
                name: schemaName,
                item: AI_SCREENING_PAGE_URL,
              },
            ],
          }),
          faqPageJsonLd([...AI_SCREENING_AGENT_WORKFLOW_FAQS]),
        ]}
      />
      <AiScreeningAgentWorkflowPage />
    </>
  );
}