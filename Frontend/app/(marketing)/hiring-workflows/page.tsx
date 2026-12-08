import type { Metadata } from "next";

import { HiringWorkflowsPage } from "@/components/landing/hiring-workflows/HiringWorkflowsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  HIRING_WORKFLOWS_FAQS,
  HIRING_WORKFLOWS_PATH,
  HIRING_WORKFLOWS_SEO,
  hiringWorkflowsMetadata,
} from "@/lib/hiringWorkflows";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = hiringWorkflowsMetadata();

export default function HiringWorkflowsRoutePage() {
  const pageUrl = absoluteUrl(HIRING_WORKFLOWS_PATH);
  const schemaName = schemaDisplayName(HIRING_WORKFLOWS_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: HIRING_WORKFLOWS_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...HIRING_WORKFLOWS_FAQS]),
        ]}
      />
      <HiringWorkflowsPage />
    </>
  );
}