import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  PLATFORM_AI_ENGAGEMENT,
  PLATFORM_AI_ENGAGEMENT_SEO,
  platformAiEngagementMetadata,
  platformAiEngagementPageUrl,
} from "@/lib/platform/aiEngagement";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = platformAiEngagementMetadata();

export default function PlatformAiEngagementPage() {
  const pageUrl = platformAiEngagementPageUrl();
  const config = PLATFORM_AI_ENGAGEMENT;
  const schemaName = schemaDisplayName(PLATFORM_AI_ENGAGEMENT_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: PLATFORM_AI_ENGAGEMENT_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}
