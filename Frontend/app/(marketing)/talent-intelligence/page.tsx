import type { Metadata } from "next";

import { TalentIntelligencePage } from "@/components/landing/talent-intelligence/TalentIntelligencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";
import {
  TALENT_INTELLIGENCE_FAQS,
  TALENT_INTELLIGENCE_PATH,
  TALENT_INTELLIGENCE_SEO,
  talentIntelligenceMetadata,
} from "@/lib/talentIntelligence";

export const metadata: Metadata = talentIntelligenceMetadata();

export default function TalentIntelligenceRoutePage() {
  const pageUrl = absoluteUrl(TALENT_INTELLIGENCE_PATH);
  const schemaName = schemaDisplayName(TALENT_INTELLIGENCE_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: TALENT_INTELLIGENCE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...TALENT_INTELLIGENCE_FAQS]),
        ]}
      />
      <TalentIntelligencePage />
    </>
  );
}