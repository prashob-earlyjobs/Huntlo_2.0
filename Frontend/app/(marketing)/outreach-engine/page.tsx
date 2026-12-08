import type { Metadata } from "next";

import { OutreachEnginePage } from "@/components/landing/outreach-engine/OutreachEnginePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  OUTREACH_ENGINE_FAQS,
  OUTREACH_ENGINE_PATH,
  OUTREACH_ENGINE_SEO,
  outreachEngineMetadata,
} from "@/lib/outreachEngine";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = outreachEngineMetadata();

export default function OutreachEngineRoutePage() {
  const pageUrl = absoluteUrl(OUTREACH_ENGINE_PATH);
  const schemaName = schemaDisplayName(OUTREACH_ENGINE_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: OUTREACH_ENGINE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...OUTREACH_ENGINE_FAQS]),
        ]}
      />
      <OutreachEnginePage />
    </>
  );
}