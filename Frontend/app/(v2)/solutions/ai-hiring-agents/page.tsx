import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  AI_HIRING_AGENTS,
  AI_HIRING_AGENTS_SEO,
  aiHiringAgentsMetadata,
} from "@/lib/solutions/aiHiringAgents";

export const metadata: Metadata = aiHiringAgentsMetadata();

const schemaName = schemaDisplayName(AI_HIRING_AGENTS_SEO.title);

export default function AiHiringAgentsPage() {
  const config = AI_HIRING_AGENTS;

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/solutions/ai-hiring-agents#webpage",
            url: "https://www.huntlo.ai/solutions/ai-hiring-agents",
            name: schemaName,
            description: AI_HIRING_AGENTS_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "Solutions", item: "https://www.huntlo.ai/solutions" },
              {
                name: schemaName,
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
