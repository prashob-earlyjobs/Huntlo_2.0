import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  HIGH_VOLUME_CANDIDATE_SCREENING,
  HIGH_VOLUME_CANDIDATE_SCREENING_SEO,
  highVolumeCandidateScreeningMetadata,
  highVolumeCandidateScreeningPageUrl,
} from "@/lib/agents/highVolumeCandidateScreening";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = highVolumeCandidateScreeningMetadata();

export default function HighVolumeCandidateScreeningPage() {
  const pageUrl = highVolumeCandidateScreeningPageUrl();
  const config = HIGH_VOLUME_CANDIDATE_SCREENING;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(HIGH_VOLUME_CANDIDATE_SCREENING_SEO.title),
              description: HIGH_VOLUME_CANDIDATE_SCREENING_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsHighVolumeCandidateScreening,
              aboutName: "High-Volume Candidate Screening",
              mainEntityName: "Huntlo High-Volume Candidate Screening",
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
