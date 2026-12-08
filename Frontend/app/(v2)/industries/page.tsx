import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { collectionPageGraphJsonLd, faqPageJsonLd, schemaDisplayName } from "@/lib/jsonLd";
import {
  INDUSTRIES_OVERVIEW,
  INDUSTRIES_OVERVIEW_SEO,
  industriesOverviewMetadata,
  industriesOverviewPageUrl,
} from "@/lib/industries/industriesOverview";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = industriesOverviewMetadata();

const INDUSTRY_HUB_ITEMS = [
  { name: "Logistics & warehousing", href: "/industries/logistics-warehousing" },
  { name: "Quick commerce & delivery", href: "/industries/ecommerce-quick-commerce" },
  { name: "Retail & QSR", href: "/industries/retail-qsr" },
  { name: "BPO & customer support", href: "/industries/bpo-customer-support" },
  { name: "Manufacturing", href: "/industries/manufacturing" },
  { name: "Staffing & recruitment agencies", href: "/industries/staffing-recruitment" },
] as const;

export default function IndustriesOverviewPage() {
  const pageUrl = industriesOverviewPageUrl();
  const config = INDUSTRIES_OVERVIEW;

  return (
    <>
      <JsonLd
        data={[
          collectionPageGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(INDUSTRIES_OVERVIEW_SEO.title),
            description: INDUSTRIES_OVERVIEW_SEO.description,
            items: INDUSTRY_HUB_ITEMS.map((item) => ({
              name: item.name,
              url: absoluteUrl(item.href),
            })),
            breadcrumbs: config.breadcrumbs.map((item) => ({
              name: item.name,
              item: absoluteUrl(item.href),
            })),
          }),
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}