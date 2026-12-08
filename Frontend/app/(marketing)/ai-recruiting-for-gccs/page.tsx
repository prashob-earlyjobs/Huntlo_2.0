import type { Metadata } from "next";

import { AiRecruitingForGccsPage } from "@/components/landing/ai-recruiting-for-gccs/AiRecruitingForGccsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_FOR_GCCS_FAQS,
  AI_RECRUITING_FOR_GCCS_PATH,
  AI_RECRUITING_FOR_GCCS_SEO,
  aiRecruitingForGccsMetadata,
} from "@/lib/aiRecruitingForGccs";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruitingForGccsMetadata();

export default function AiRecruitingForGccsRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITING_FOR_GCCS_PATH);
  const schemaName = schemaDisplayName(AI_RECRUITING_FOR_GCCS_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITING_FOR_GCCS_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITING_FOR_GCCS_FAQS]),
        ]}
      />
      <AiRecruitingForGccsPage />
    </>
  );
}