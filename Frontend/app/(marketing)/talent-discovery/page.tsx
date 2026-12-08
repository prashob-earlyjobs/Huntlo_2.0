import type { Metadata } from "next";

import { TalentDiscoveryPage } from "@/components/landing/talent-discovery/TalentDiscoveryPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";
import {
  TALENT_DISCOVERY_FAQS,
  TALENT_DISCOVERY_PATH,
  TALENT_DISCOVERY_SEO,
  talentDiscoveryMetadata,
} from "@/lib/talentDiscovery";

export const metadata: Metadata = talentDiscoveryMetadata();

export default function TalentDiscoveryRoutePage() {
  const pageUrl = absoluteUrl(TALENT_DISCOVERY_PATH);
  const schemaName = schemaDisplayName(TALENT_DISCOVERY_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: TALENT_DISCOVERY_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...TALENT_DISCOVERY_FAQS]),
        ]}
      />
      <TalentDiscoveryPage />
    </>
  );
}