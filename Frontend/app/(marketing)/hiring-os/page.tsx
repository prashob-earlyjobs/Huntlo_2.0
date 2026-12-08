import type { Metadata } from "next";

import { HiringOsPage } from "@/components/landing/hiring-os/HiringOsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  HIRING_OS_FAQS,
  HIRING_OS_PATH,
  HIRING_OS_SEO,
  hiringOsMetadata,
} from "@/lib/hiringOs";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = hiringOsMetadata();

export default function HiringOsRoutePage() {
  const pageUrl = absoluteUrl(HIRING_OS_PATH);
  const schemaName = schemaDisplayName(HIRING_OS_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: HIRING_OS_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...HIRING_OS_FAQS]),
        ]}
      />
      <HiringOsPage />
    </>
  );
}
