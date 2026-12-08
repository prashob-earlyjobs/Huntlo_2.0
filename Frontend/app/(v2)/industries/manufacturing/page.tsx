import type { Metadata } from "next";

import { IndustryLandingPage } from "@/components/huntlo/industries/IndustryLandingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  MANUFACTURING,
  MANUFACTURING_SEO,
  manufacturingMetadata,
  manufacturingPageUrl,
} from "@/lib/industries/manufacturing";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = manufacturingMetadata();

export default function ManufacturingPage() {
  const pageUrl = manufacturingPageUrl();
  const config = MANUFACTURING;
  const schemaName = schemaDisplayName(MANUFACTURING_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: MANUFACTURING_SEO.description,
            serviceType: "manufacturing hiring software",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "Industries", item: absoluteUrl("/industries") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...config.faqs.items]),
        ]}
      />
      <IndustryLandingPage config={config} />
    </>
  );
}
