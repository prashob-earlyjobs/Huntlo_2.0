import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  AI_RETENTION_AGENTS,
  AI_RETENTION_AGENTS_SEO,
  aiRetentionAgentsMetadata,
} from "@/lib/solutions/aiRetentionAgents";

export const metadata: Metadata = aiRetentionAgentsMetadata();

const schemaName = schemaDisplayName(AI_RETENTION_AGENTS_SEO.title);

export default function AiRetentionAgentsPage() {
  const config = AI_RETENTION_AGENTS;

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/solutions/ai-retention-agents#webpage",
            url: "https://www.huntlo.ai/solutions/ai-retention-agents",
            name: schemaName,
            description: AI_RETENTION_AGENTS_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "Solutions", item: "https://www.huntlo.ai/solutions" },
              {
                name: schemaName,
                item: "https://www.huntlo.ai/solutions/ai-retention-agents",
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
