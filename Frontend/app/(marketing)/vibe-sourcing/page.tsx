import type { Metadata } from "next";

import { VibeSourcingPage } from "@/components/landing/vibe-sourcing/VibeSourcingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  VIBE_SOURCING_FAQS,
  VIBE_SOURCING_PATH,
  VIBE_SOURCING_SEO,
  vibeSourcingMetadata,
} from "@/lib/vibeSourcing";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = vibeSourcingMetadata();

export default function VibeSourcingRoutePage() {
  const pageUrl = absoluteUrl(VIBE_SOURCING_PATH);
  const schemaName = schemaDisplayName(VIBE_SOURCING_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: VIBE_SOURCING_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...VIBE_SOURCING_FAQS]),
        ]}
      />
      <VibeSourcingPage />
    </>
  );
}