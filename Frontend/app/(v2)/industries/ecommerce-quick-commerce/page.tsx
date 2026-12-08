import type { Metadata } from "next";

import { IndustryLandingPage } from "@/components/huntlo/industries/IndustryLandingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ECOMMERCE_QUICK_COMMERCE,
  ECOMMERCE_QUICK_COMMERCE_SEO,
  ecommerceQuickCommerceMetadata,
  ecommerceQuickCommercePageUrl,
} from "@/lib/industries/ecommerceQuickCommerce";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = ecommerceQuickCommerceMetadata();

export default function EcommerceQuickCommercePage() {
  const pageUrl = ecommerceQuickCommercePageUrl();
  const config = ECOMMERCE_QUICK_COMMERCE;
  const schemaName = schemaDisplayName(ECOMMERCE_QUICK_COMMERCE_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: ECOMMERCE_QUICK_COMMERCE_SEO.description,
            serviceType: "quick commerce hiring software",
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
