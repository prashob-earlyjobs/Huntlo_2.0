import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  STAFFING_AGENCY_SCREENING,
  STAFFING_AGENCY_SCREENING_SEO,
  staffingAgencyScreeningMetadata,
  staffingAgencyScreeningPageUrl,
} from "@/lib/agents/staffingAgencyScreening";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = staffingAgencyScreeningMetadata();

export default function StaffingAgencyScreeningPage() {
  const pageUrl = staffingAgencyScreeningPageUrl();
  const config = STAFFING_AGENCY_SCREENING;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(STAFFING_AGENCY_SCREENING_SEO.title),
              description: STAFFING_AGENCY_SCREENING_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsStaffingAgencyScreening,
              aboutName: "Staffing Agency Screening",
              mainEntityName: "Huntlo Staffing Agency Screening",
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
