import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  PRE_JOINING_ENGAGEMENT,
  PRE_JOINING_ENGAGEMENT_CAPABILITY_STATUS,
  PRE_JOINING_ENGAGEMENT_SEO,
  preJoiningEngagementMetadata,
  preJoiningEngagementPageUrl,
} from "@/lib/agents/preJoiningEngagement";
import { isIndexableCapability } from "@/lib/agents/types";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = preJoiningEngagementMetadata();

export default function SolutionsPreJoiningFollowUpsPage() {
  const pageUrl = preJoiningEngagementPageUrl();
  const indexable = isIndexableCapability(
    PRE_JOINING_ENGAGEMENT_CAPABILITY_STATUS
  );
  const config = PRE_JOINING_ENGAGEMENT;

  return (
    <>
      {indexable ? (
        <JsonLd
          data={[
            voiceServiceGraphJsonLd({
              pageId: `${pageUrl}#webpage`,
              url: pageUrl,
              name: schemaDisplayName(PRE_JOINING_ENGAGEMENT_SEO.title),
              description: PRE_JOINING_ENGAGEMENT_SEO.description,
              serviceType: "AI Pre-Joining Follow-up Calls",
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