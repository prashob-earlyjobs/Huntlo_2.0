import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CANDIDATE_EXPERIENCE_SURVEYS,
  CANDIDATE_EXPERIENCE_SURVEYS_SEO,
  candidateExperienceSurveysMetadata,
  candidateExperienceSurveysPageUrl,
} from "@/lib/agents/candidateExperienceSurveys";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = candidateExperienceSurveysMetadata();

export default function CandidateExperienceSurveysPage() {
  const pageUrl = candidateExperienceSurveysPageUrl();
  const config = CANDIDATE_EXPERIENCE_SURVEYS;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(CANDIDATE_EXPERIENCE_SURVEYS_SEO.title),
              description: CANDIDATE_EXPERIENCE_SURVEYS_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsCandidateExperienceSurveys,
              aboutName: "Candidate Experience Surveys",
              mainEntityName: "Huntlo Candidate Experience Surveys",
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
