import type { Metadata } from "next";

import { AiExecutiveSearchAutomationPage } from "@/components/landing/ai-executive-search-automation/AiExecutiveSearchAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_EXECUTIVE_SEARCH_AUTOMATION_FAQS,
  aiExecutiveSearchAutomationMetadata,
} from "@/lib/aiExecutiveSearchAutomation";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { US_AI_EXECUTIVE_SEARCH_AUTOMATION_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiExecutiveSearchAutomationMetadata();

export default function AiExecutiveSearchAutomationRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          US_AI_EXECUTIVE_SEARCH_AUTOMATION_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...AI_EXECUTIVE_SEARCH_AUTOMATION_FAQS]),
        ]}
      />
      <AiExecutiveSearchAutomationPage />
    </>
  );
}