import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { AI_HIRING_AGENTS, aiHiringAgentsMetadata } from "@/lib/solutions/aiHiringAgents";
import { AI_HIRING_AGENTS_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiHiringAgentsMetadata();

export default function AiHiringAgentsPage() {
  const config = AI_HIRING_AGENTS;

  return (
    <>
      <JsonLd
        data={[
          AI_HIRING_AGENTS_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}
