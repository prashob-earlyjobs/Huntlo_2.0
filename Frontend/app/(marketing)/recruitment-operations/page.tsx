import type { Metadata } from "next";

import { RecruitmentOperationsPage } from "@/components/landing/recruitment-operations/RecruitmentOperationsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  RECRUITMENT_OPERATIONS_FAQS,
  RECRUITMENT_OPERATIONS_PATH,
  RECRUITMENT_OPERATIONS_SEO,
  recruitmentOperationsMetadata,
} from "@/lib/recruitmentOperations";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = recruitmentOperationsMetadata();

export default function RecruitmentOperationsRoutePage() {
  const pageUrl = absoluteUrl(RECRUITMENT_OPERATIONS_PATH);
  const schemaName = schemaDisplayName(RECRUITMENT_OPERATIONS_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: RECRUITMENT_OPERATIONS_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...RECRUITMENT_OPERATIONS_FAQS]),
        ]}
      />
      <RecruitmentOperationsPage />
    </>
  );
}
