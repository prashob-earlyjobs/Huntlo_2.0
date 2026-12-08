import type { Metadata } from "next";

import { RecruitingAgentsPage } from "@/components/landing/recruiting-agents/RecruitingAgentsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  RECRUITING_AGENTS_FAQS,
  RECRUITING_AGENTS_PATH,
  RECRUITING_AGENTS_SEO,
  recruitingAgentsMetadata,
} from "@/lib/recruitingAgents";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = recruitingAgentsMetadata();

export default function RecruitingAgentsRoutePage() {
  const pageUrl = absoluteUrl(RECRUITING_AGENTS_PATH);
  const schemaName = schemaDisplayName(RECRUITING_AGENTS_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: RECRUITING_AGENTS_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...RECRUITING_AGENTS_FAQS]),
        ]}
      />
      <RecruitingAgentsPage />
    </>
  );
}
