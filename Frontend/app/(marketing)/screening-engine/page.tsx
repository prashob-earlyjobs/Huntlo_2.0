import type { Metadata } from "next";

import { ScreeningEnginePage } from "@/components/landing/screening-engine/ScreeningEnginePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  SCREENING_ENGINE_FAQS,
  SCREENING_ENGINE_PATH,
  SCREENING_ENGINE_SEO,
  screeningEngineMetadata,
} from "@/lib/screeningEngine";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = screeningEngineMetadata();

export default function ScreeningEngineRoutePage() {
  const pageUrl = absoluteUrl(SCREENING_ENGINE_PATH);
  const schemaName = schemaDisplayName(SCREENING_ENGINE_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: SCREENING_ENGINE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...SCREENING_ENGINE_FAQS]),
        ]}
      />
      <ScreeningEnginePage />
    </>
  );
}