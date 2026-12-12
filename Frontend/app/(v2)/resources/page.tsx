import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { RESOURCES_HUB, resourcesHubMetadata } from "@/lib/resources/resourcesHub";
import { RESOURCES_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = resourcesHubMetadata();

export default function ResourcesHubPage() {
  const config = RESOURCES_HUB;

  return (
    <>
      <JsonLd
        data={[
          RESOURCES_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}
