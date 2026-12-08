import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  PLATFORM_CONVERSATION_INTELLIGENCE,
  PLATFORM_CONVERSATION_INTELLIGENCE_SEO,
  platformConversationIntelligenceMetadata,
} from "@/lib/platform/conversationIntelligence";

export const metadata: Metadata = platformConversationIntelligenceMetadata();

export default function PlatformConversationIntelligencePage() {
  const config = PLATFORM_CONVERSATION_INTELLIGENCE;

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/platform/conversation-intelligence#webpage",
            url: "https://www.huntlo.ai/platform/conversation-intelligence",
            name: PLATFORM_CONVERSATION_INTELLIGENCE_SEO.title,
            description: PLATFORM_CONVERSATION_INTELLIGENCE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "Platform", item: "https://www.huntlo.ai/platform" },
              {
                name: "Conversation Intelligence",
                item: "https://www.huntlo.ai/platform/conversation-intelligence",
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
