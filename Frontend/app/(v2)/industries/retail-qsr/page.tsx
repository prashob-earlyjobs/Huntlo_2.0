import type { Metadata } from "next";

import { IndustryLandingPage } from "@/components/huntlo/industries/IndustryLandingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  RETAIL_QSR,
  RETAIL_QSR_SEO,
  retailQsrMetadata,
  retailQsrPageUrl,
} from "@/lib/industries/retailQsr";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = retailQsrMetadata();

export default function RetailQsrPage() {
  const pageUrl = retailQsrPageUrl();
  const config = RETAIL_QSR;
  const schemaName = schemaDisplayName(RETAIL_QSR_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: RETAIL_QSR_SEO.description,
            serviceType: "retail hiring software",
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
