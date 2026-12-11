import type { Metadata } from "next";

import { Huntlo360Page } from "@/components/landing/huntlo360/Huntlo360Page";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  HUNTLO360_FAQS,
  HUNTLO360_PATH,
  HUNTLO360_SEO,
  huntlo360Metadata,
} from "@/lib/huntlo360";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = huntlo360Metadata();

export default function Huntlo360RoutePage() {
  const pageUrl = absoluteUrl(HUNTLO360_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(HUNTLO360_SEO.title),
            description: HUNTLO360_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "Huntlo360", item: pageUrl },
            ],
          }),
          faqPageJsonLd([...HUNTLO360_FAQS]),
        ]}
      />
      <Huntlo360Page />
    </>
  );
}