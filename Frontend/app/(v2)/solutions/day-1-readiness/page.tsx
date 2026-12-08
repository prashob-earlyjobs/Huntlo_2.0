import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ONBOARDING_DOCUMENT_READINESS,
  ONBOARDING_DOCUMENT_READINESS_CAPABILITY_STATUS,
  ONBOARDING_DOCUMENT_READINESS_SEO,
  onboardingDocumentReadinessMetadata,
  onboardingDocumentReadinessPageUrl,
} from "@/lib/agents/onboardingDocumentReadiness";
import { isIndexableCapability } from "@/lib/agents/types";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = onboardingDocumentReadinessMetadata();

const schemaName = schemaDisplayName(ONBOARDING_DOCUMENT_READINESS_SEO.title);

export default function SolutionsDay1ReadinessPage() {
  const pageUrl = onboardingDocumentReadinessPageUrl();
  const indexable = isIndexableCapability(
    ONBOARDING_DOCUMENT_READINESS_CAPABILITY_STATUS
  );
  const config = ONBOARDING_DOCUMENT_READINESS;

  return (
    <>
      {indexable ? (
        <JsonLd
          data={[
            voiceServiceGraphJsonLd({
              pageId: `${pageUrl}#webpage`,
              url: pageUrl,
              name: schemaName,
              description: ONBOARDING_DOCUMENT_READINESS_SEO.description,
              serviceType: "Day-1 readiness AI onboarding document calls",
              breadcrumbs: config.breadcrumbs.map((item) => ({
                name: item.name,
                item: absoluteUrl(item.href),
              })),
            }),
            faqPageJsonLd([...config.faqs]),
          ]}
        />
      ) : null}
      <ScreeningWorkflowPage config={config} />
    </>
  );
}