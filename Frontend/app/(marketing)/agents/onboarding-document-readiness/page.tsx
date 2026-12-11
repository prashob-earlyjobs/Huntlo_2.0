import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ONBOARDING_DOCUMENT_READINESS,
  ONBOARDING_DOCUMENT_READINESS_SEO,
  onboardingDocumentReadinessMetadata,
  onboardingDocumentReadinessPageUrl,
} from "@/lib/agents/onboardingDocumentReadiness";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = onboardingDocumentReadinessMetadata();

export default function OnboardingDocumentReadinessPage() {
  const pageUrl = onboardingDocumentReadinessPageUrl();
  const config = ONBOARDING_DOCUMENT_READINESS;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(ONBOARDING_DOCUMENT_READINESS_SEO.title),
              description: ONBOARDING_DOCUMENT_READINESS_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsOnboardingDocumentReadiness,
              aboutName: "Onboarding Document Readiness",
              mainEntityName: "Huntlo Onboarding Document Readiness",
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
