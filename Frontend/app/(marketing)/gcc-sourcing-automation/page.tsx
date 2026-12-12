import type { Metadata } from "next";

import { GccSourcingAutomationPage } from "@/components/landing/gcc-sourcing-automation/GccSourcingAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  GCC_SOURCING_AUTOMATION_FAQS,
  gccSourcingAutomationMetadata,
} from "@/lib/gccSourcingAutomation";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { GCC_SOURCING_AUTOMATION_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = gccSourcingAutomationMetadata();

export default function GccSourcingAutomationRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          GCC_SOURCING_AUTOMATION_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...GCC_SOURCING_AUTOMATION_FAQS]),
        ]}
      />
      <GccSourcingAutomationPage />
    </>
  );
}
