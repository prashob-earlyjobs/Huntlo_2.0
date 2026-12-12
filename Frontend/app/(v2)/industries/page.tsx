import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/jsonLd";
import {
  INDUSTRIES_OVERVIEW,
  industriesOverviewMetadata,
} from "@/lib/industries/industriesOverview";
import { INDUSTRIES_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = industriesOverviewMetadata();

export default function IndustriesOverviewPage() {
  const config = INDUSTRIES_OVERVIEW;

  return (
    <>
      <JsonLd
        data={[
          INDUSTRIES_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}
