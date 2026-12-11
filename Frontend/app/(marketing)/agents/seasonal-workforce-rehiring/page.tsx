import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SEASONAL_WORKFORCE_REHIRING,
  SEASONAL_WORKFORCE_REHIRING_SEO,
  seasonalWorkforceRehiringMetadata,
  seasonalWorkforceRehiringPageUrl,
} from "@/lib/agents/seasonalWorkforceRehiring";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = seasonalWorkforceRehiringMetadata();

export default function SeasonalWorkforceRehiringPage() {
  const pageUrl = seasonalWorkforceRehiringPageUrl();
  const config = SEASONAL_WORKFORCE_REHIRING;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(SEASONAL_WORKFORCE_REHIRING_SEO.title),
              description: SEASONAL_WORKFORCE_REHIRING_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsSeasonalWorkforceRehiring,
              aboutName: "Seasonal Workforce Rehiring",
              mainEntityName: "Huntlo Seasonal Workforce Rehiring",
            }),
            breadcrumbJsonLd(
              config.breadcrumbs.map((item) => ({
                name: item.name,
                href: item.href,
              }))
            ),
            faqPageJsonLd([...config.faqs]),
          ]}
      />
      <ScreeningWorkflowPage config={config} />
    </>
  );
}
