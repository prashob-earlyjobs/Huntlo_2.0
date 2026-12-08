import type { Metadata } from "next";

import { IndustryLandingPage } from "@/components/huntlo/industries/IndustryLandingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  BPO_CUSTOMER_SUPPORT,
  BPO_CUSTOMER_SUPPORT_SEO,
  bpoCustomerSupportMetadata,
  bpoCustomerSupportPageUrl,
} from "@/lib/industries/bpoCustomerSupport";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = bpoCustomerSupportMetadata();

export default function BpoCustomerSupportPage() {
  const pageUrl = bpoCustomerSupportPageUrl();
  const config = BPO_CUSTOMER_SUPPORT;
  const schemaName = schemaDisplayName(BPO_CUSTOMER_SUPPORT_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: BPO_CUSTOMER_SUPPORT_SEO.description,
            serviceType: "BPO hiring software",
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
