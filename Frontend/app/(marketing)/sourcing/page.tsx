import type { Metadata } from "next";

import { SourcingPageContent } from "@/components/marketing/sourcing/SourcingPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SOURCING_FAQS,
  SOURCING_PATH,
  SOURCING_SEO,
  sourcingMetadata,
} from "@/lib/sourcing";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = sourcingMetadata();

export default function SourcingPage() {
  const pageUrl = absoluteUrl(SOURCING_PATH);
  const schemaName = schemaDisplayName(SOURCING_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: SOURCING_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...SOURCING_FAQS]),
        ]}
      />
      <SourcingPageContent />
    </>
  );
}
