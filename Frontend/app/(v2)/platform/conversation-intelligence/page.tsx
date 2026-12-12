import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/jsonLd";
import {
  PLATFORM_CONVERSATION_INTELLIGENCE,
  platformConversationIntelligenceMetadata,
} from "@/lib/platform/conversationIntelligence";
import { CONVERSATION_INTELLIGENCE_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = platformConversationIntelligenceMetadata();

export default function PlatformConversationIntelligencePage() {
  const config = PLATFORM_CONVERSATION_INTELLIGENCE;

  return (
    <>
      <JsonLd
        data={[
          CONVERSATION_INTELLIGENCE_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}
