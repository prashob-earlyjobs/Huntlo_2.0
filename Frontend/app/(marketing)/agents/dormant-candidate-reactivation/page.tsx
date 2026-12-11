import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  DORMANT_CANDIDATE_REACTIVATION,
  DORMANT_CANDIDATE_REACTIVATION_SEO,
  dormantCandidateReactivationMetadata,
  dormantCandidateReactivationPageUrl,
} from "@/lib/agents/dormantCandidateReactivation";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = dormantCandidateReactivationMetadata();

export default function DormantCandidateReactivationPage() {
  const pageUrl = dormantCandidateReactivationPageUrl();
  const config = DORMANT_CANDIDATE_REACTIVATION;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(DORMANT_CANDIDATE_REACTIVATION_SEO.title),
              description: DORMANT_CANDIDATE_REACTIVATION_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsDormantCandidateReactivation,
              aboutName: "Dormant Candidate Reactivation",
              mainEntityName: "Huntlo Dormant Candidate Reactivation",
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
