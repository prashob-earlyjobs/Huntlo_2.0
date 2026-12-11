import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  PRE_JOINING_ENGAGEMENT,
  PRE_JOINING_ENGAGEMENT_SEO,
  preJoiningEngagementMetadata,
  preJoiningEngagementPageUrl,
} from "@/lib/agents/preJoiningEngagement";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = preJoiningEngagementMetadata();

export default function PreJoiningEngagementPage() {
  const pageUrl = preJoiningEngagementPageUrl();
  const config = PRE_JOINING_ENGAGEMENT;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(PRE_JOINING_ENGAGEMENT_SEO.title),
              description: PRE_JOINING_ENGAGEMENT_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsPreJoiningEngagement,
              aboutName: "Pre-Joining Engagement",
              mainEntityName: "Huntlo Pre-Joining Engagement",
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
