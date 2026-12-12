import type { Metadata } from "next";

import { GccTalentIntelligencePage } from "@/components/landing/gcc-talent-intelligence/GccTalentIntelligencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  GCC_TALENT_INTELLIGENCE_FAQS,
  gccTalentIntelligenceMetadata,
} from "@/lib/gccTalentIntelligence";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { GCC_TALENT_INTELLIGENCE_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = gccTalentIntelligenceMetadata();

export default function GccTalentIntelligenceRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          GCC_TALENT_INTELLIGENCE_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...GCC_TALENT_INTELLIGENCE_FAQS]),
        ]}
      />
      <GccTalentIntelligencePage />
    </>
  );
}
