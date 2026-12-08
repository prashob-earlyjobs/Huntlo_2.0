import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  AI_ONBOARDING_AGENTS,
  AI_ONBOARDING_AGENTS_SEO,
  aiOnboardingAgentsMetadata,
} from "@/lib/solutions/aiOnboardingAgents";

export const metadata: Metadata = aiOnboardingAgentsMetadata();

const schemaName = schemaDisplayName(AI_ONBOARDING_AGENTS_SEO.title);

export default function AiOnboardingAgentsPage() {
  const config = AI_ONBOARDING_AGENTS;

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/solutions/ai-onboarding-agents#webpage",
            url: "https://www.huntlo.ai/solutions/ai-onboarding-agents",
            name: schemaName,
            description: AI_ONBOARDING_AGENTS_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "Solutions", item: "https://www.huntlo.ai/solutions" },
              {
                name: schemaName,
                item: "https://www.huntlo.ai/solutions/ai-onboarding-agents",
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
