import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  AI_HIRING_AGENTS,
  AI_HIRING_AGENTS_SEO,
  aiHiringAgentsMetadata,
} from "@/lib/solutions/aiHiringAgents";

export const metadata: Metadata = aiHiringAgentsMetadata();

export default function AiHiringAgentsPage() {
  const config = AI_HIRING_AGENTS;

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/solutions/ai-hiring-agents#webpage",
            url: "https://www.huntlo.ai/solutions/ai-hiring-agents",
            name: AI_HIRING_AGENTS_SEO.title,
            description: AI_HIRING_AGENTS_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "Solutions", item: "https://www.huntlo.ai/solutions" },
              {
                name: "AI Hiring Agents",
                item: "https://www.huntlo.ai/solutions/ai-hiring-agents",
              },
            ],
          }),
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}
