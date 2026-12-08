import type { Metadata } from "next";

import { TalentOperationsPage } from "@/components/landing/talent-operations/TalentOperationsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";
import {
  TALENT_OPERATIONS_FAQS,
  TALENT_OPERATIONS_PATH,
  TALENT_OPERATIONS_SEO,
  talentOperationsMetadata,
} from "@/lib/talentOperations";

export const metadata: Metadata = talentOperationsMetadata();

export default function TalentOperationsRoutePage() {
  const pageUrl = absoluteUrl(TALENT_OPERATIONS_PATH);
  const schemaName = schemaDisplayName(TALENT_OPERATIONS_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: TALENT_OPERATIONS_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...TALENT_OPERATIONS_FAQS]),
        ]}
      />
      <TalentOperationsPage />
    </>
  );
}