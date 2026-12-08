import type { Metadata } from "next";

import { GccTalentIntelligencePage } from "@/components/landing/gcc-talent-intelligence/GccTalentIntelligencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  GCC_TALENT_INTELLIGENCE_FAQS,
  GCC_TALENT_INTELLIGENCE_PATH,
  GCC_TALENT_INTELLIGENCE_SEO,
  gccTalentIntelligenceMetadata,
} from "@/lib/gccTalentIntelligence";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = gccTalentIntelligenceMetadata();

export default function GccTalentIntelligenceRoutePage() {
  const pageUrl = absoluteUrl(GCC_TALENT_INTELLIGENCE_PATH);
  const schemaName = schemaDisplayName(GCC_TALENT_INTELLIGENCE_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: GCC_TALENT_INTELLIGENCE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...GCC_TALENT_INTELLIGENCE_FAQS]),
        ]}
      />
      <GccTalentIntelligencePage />
    </>
  );
}