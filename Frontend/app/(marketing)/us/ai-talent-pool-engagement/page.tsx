import type { Metadata } from "next";

import { AiTalentPoolEngagementPage } from "@/components/landing/ai-talent-pool-engagement/AiTalentPoolEngagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_TALENT_POOL_ENGAGEMENT_FAQS,
  AI_TALENT_POOL_ENGAGEMENT_PATH,
  AI_TALENT_POOL_ENGAGEMENT_SEO,
  aiTalentPoolEngagementMetadata,
} from "@/lib/aiTalentPoolEngagement";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiTalentPoolEngagementMetadata();

const schemaName = schemaDisplayName(AI_TALENT_POOL_ENGAGEMENT_SEO.title);

export default function AiTalentPoolEngagementRoutePage() {
  const pageUrl = absoluteUrl(AI_TALENT_POOL_ENGAGEMENT_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_TALENT_POOL_ENGAGEMENT_SEO.description,
            serviceType: "talent pool engagement",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_TALENT_POOL_ENGAGEMENT_FAQS]),
        ]}
      />
      <AiTalentPoolEngagementPage />
    </>
  );
}