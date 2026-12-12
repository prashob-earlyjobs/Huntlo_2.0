import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  WORKFORCE_AVAILABILITY_REFRESH,
  WORKFORCE_AVAILABILITY_REFRESH_SEO,
  workforceAvailabilityRefreshMetadata,
  workforceAvailabilityRefreshPageUrl,
} from "@/lib/agents/workforceAvailabilityRefresh";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = workforceAvailabilityRefreshMetadata();

export default function WorkforceAvailabilityRefreshPage() {
  const pageUrl = workforceAvailabilityRefreshPageUrl();
  const config = WORKFORCE_AVAILABILITY_REFRESH;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(WORKFORCE_AVAILABILITY_REFRESH_SEO.title),
              description: WORKFORCE_AVAILABILITY_REFRESH_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsWorkforceAvailabilityRefresh,
              aboutName: "Workforce Availability Refresh",
              mainEntityName: "Huntlo Workforce Availability Refresh",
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
