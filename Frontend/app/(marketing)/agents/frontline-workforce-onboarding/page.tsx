import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  FRONTLINE_WORKFORCE_ONBOARDING,
  FRONTLINE_WORKFORCE_ONBOARDING_SEO,
  frontlineWorkforceOnboardingMetadata,
  frontlineWorkforceOnboardingPageUrl,
} from "@/lib/agents/frontlineWorkforceOnboarding";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = frontlineWorkforceOnboardingMetadata();

export default function FrontlineWorkforceOnboardingPage() {
  const pageUrl = frontlineWorkforceOnboardingPageUrl();
  const config = FRONTLINE_WORKFORCE_ONBOARDING;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(FRONTLINE_WORKFORCE_ONBOARDING_SEO.title),
              description: FRONTLINE_WORKFORCE_ONBOARDING_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsFrontlineWorkforceOnboarding,
              aboutName: "Frontline Workforce Onboarding",
              mainEntityName: "Huntlo Frontline Workforce Onboarding",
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
