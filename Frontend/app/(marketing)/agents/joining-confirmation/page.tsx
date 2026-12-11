import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  JOINING_CONFIRMATION,
  JOINING_CONFIRMATION_SEO,
  joiningConfirmationMetadata,
  joiningConfirmationPageUrl,
} from "@/lib/agents/joiningConfirmation";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = joiningConfirmationMetadata();

export default function JoiningConfirmationPage() {
  const pageUrl = joiningConfirmationPageUrl();
  const config = JOINING_CONFIRMATION;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(JOINING_CONFIRMATION_SEO.title),
              description: JOINING_CONFIRMATION_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsJoiningConfirmation,
              aboutName: "Joining Confirmation",
              mainEntityName: "Huntlo Joining Confirmation",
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
