import type { Metadata } from "next";

import { IndustryLandingPage } from "@/components/huntlo/industries/IndustryLandingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  LOGISTICS_WAREHOUSING,
  LOGISTICS_WAREHOUSING_SEO,
  logisticsWarehousingMetadata,
  logisticsWarehousingPageUrl,
} from "@/lib/industries/logisticsWarehousing";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = logisticsWarehousingMetadata();

export default function LogisticsWarehousingPage() {
  const pageUrl = logisticsWarehousingPageUrl();
  const config = LOGISTICS_WAREHOUSING;
  const schemaName = schemaDisplayName(LOGISTICS_WAREHOUSING_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: LOGISTICS_WAREHOUSING_SEO.description,
            serviceType: "logistics hiring software",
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
