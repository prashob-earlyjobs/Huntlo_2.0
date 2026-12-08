import type { Metadata } from "next";

import { AgenticAiPlatformPage } from "@/components/landing/agentic-ai-platform/AgenticAiPlatformPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AGENTIC_AI_PLATFORM_FAQS,
  AGENTIC_AI_PLATFORM_PATH,
  AGENTIC_AI_PLATFORM_SEO,
  agenticAiPlatformMetadata,
} from "@/lib/agenticAiPlatform";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = agenticAiPlatformMetadata();

export default function AgenticAiPlatformRoutePage() {
  const pageUrl = absoluteUrl(AGENTIC_AI_PLATFORM_PATH);
  const schemaName = schemaDisplayName(AGENTIC_AI_PLATFORM_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AGENTIC_AI_PLATFORM_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AGENTIC_AI_PLATFORM_FAQS]),
        ]}
      />
      <AgenticAiPlatformPage />
    </>
  );
}
