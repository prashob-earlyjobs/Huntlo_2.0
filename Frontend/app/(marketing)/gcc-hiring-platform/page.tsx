import type { Metadata } from "next";

import { GccHiringPlatformPage } from "@/components/landing/gcc-hiring-platform/GccHiringPlatformPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  GCC_HIRING_PLATFORM_FAQS,
  GCC_HIRING_PLATFORM_PATH,
  GCC_HIRING_PLATFORM_SEO,
  gccHiringPlatformMetadata,
} from "@/lib/gccHiringPlatform";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = gccHiringPlatformMetadata();

export default function GccHiringPlatformRoutePage() {
  const pageUrl = absoluteUrl(GCC_HIRING_PLATFORM_PATH);
  const schemaName = schemaDisplayName(GCC_HIRING_PLATFORM_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: GCC_HIRING_PLATFORM_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...GCC_HIRING_PLATFORM_FAQS]),
        ]}
      />
      <GccHiringPlatformPage />
    </>
  );
}