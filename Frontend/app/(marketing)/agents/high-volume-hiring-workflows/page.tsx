import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  HIGH_VOLUME_HIRING_WORKFLOWS,
  HIGH_VOLUME_HIRING_WORKFLOWS_SEO,
  highVolumeHiringWorkflowsMetadata,
  highVolumeHiringWorkflowsPageUrl,
} from "@/lib/agents/highVolumeHiringWorkflows";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = highVolumeHiringWorkflowsMetadata();

export default function HighVolumeHiringWorkflowsPage() {
  const pageUrl = highVolumeHiringWorkflowsPageUrl();
  const config = HIGH_VOLUME_HIRING_WORKFLOWS;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(HIGH_VOLUME_HIRING_WORKFLOWS_SEO.title),
              description: HIGH_VOLUME_HIRING_WORKFLOWS_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsHighVolumeHiringWorkflows,
              aboutName: "High-Volume Hiring Workflows",
              mainEntityName: "Huntlo High-Volume Hiring Workflows",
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
