import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  PLATFORM_AI_SOURCING,
  PLATFORM_AI_SOURCING_SEO,
  platformAiSourcingMetadata,
  platformAiSourcingPageUrl,
} from "@/lib/platform/aiSourcing";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = platformAiSourcingMetadata();

export default function PlatformAiSourcingPage() {
  const pageUrl = platformAiSourcingPageUrl();
  const config = PLATFORM_AI_SOURCING;
  const schemaName = schemaDisplayName(PLATFORM_AI_SOURCING_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: PLATFORM_AI_SOURCING_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}
