import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import {
  CONCERN_IDENTIFICATION,
  CONCERN_IDENTIFICATION_SEO,
  concernIdentificationMetadata,
  concernIdentificationPageUrl,
} from "@/lib/solutions/concernIdentification";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = concernIdentificationMetadata();

export default function ConcernIdentificationPage() {
  const pageUrl = concernIdentificationPageUrl();
  const config = CONCERN_IDENTIFICATION;

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(CONCERN_IDENTIFICATION_SEO.title),
            description: CONCERN_IDENTIFICATION_SEO.description,
            serviceType: "AI concern identification in hiring calls",
            breadcrumbs: config.breadcrumbs.map((item) => ({
              name: item.name,
              item: absoluteUrl(item.href),
            })),
          }),
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}