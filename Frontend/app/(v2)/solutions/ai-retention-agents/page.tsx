import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { AI_RETENTION_AGENTS, aiRetentionAgentsMetadata } from "@/lib/solutions/aiRetentionAgents";
import { AI_RETENTION_AGENTS_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiRetentionAgentsMetadata();

export default function AiRetentionAgentsPage() {
  const config = AI_RETENTION_AGENTS;

  return (
    <>
      <JsonLd
        data={[
          AI_RETENTION_AGENTS_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}
