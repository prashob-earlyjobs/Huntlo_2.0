import type { Metadata } from "next";

import { AgenticHiringPage } from "@/components/landing/agentic-hiring/AgenticHiringPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AGENTIC_HIRING_FAQS,
  AGENTIC_HIRING_PATH,
  AGENTIC_HIRING_SEO,
  agenticHiringMetadata,
} from "@/lib/agenticHiring";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = agenticHiringMetadata();

export default function AgenticHiringRoutePage() {
  const pageUrl = absoluteUrl(AGENTIC_HIRING_PATH);
  const schemaName = schemaDisplayName(AGENTIC_HIRING_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AGENTIC_HIRING_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AGENTIC_HIRING_FAQS]),
        ]}
      />
      <AgenticHiringPage />
    </>
  );
}
