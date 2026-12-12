import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/jsonLd";
import {
  AI_ONBOARDING_AGENTS,
  aiOnboardingAgentsMetadata,
} from "@/lib/solutions/aiOnboardingAgents";
import { AI_ONBOARDING_AGENTS_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiOnboardingAgentsMetadata();

export default function AiOnboardingAgentsPage() {
  const config = AI_ONBOARDING_AGENTS;

  return (
    <>
      <JsonLd
        data={[
          AI_ONBOARDING_AGENTS_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}
