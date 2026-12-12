import type { Metadata } from "next";

import { AiHiringInfrastructurePage } from "@/components/landing/ai-hiring-infrastructure/AiHiringInfrastructurePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { AI_HIRING_FAQS, aiHiringInfrastructureMetadata } from "@/lib/aiHiringInfrastructure";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { AI_HIRING_INFRASTRUCTURE_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiHiringInfrastructureMetadata();

export default function AiHiringInfrastructureRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          AI_HIRING_INFRASTRUCTURE_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...AI_HIRING_FAQS]),
        ]}
      />
      <AiHiringInfrastructurePage />
    </>
  );
}
