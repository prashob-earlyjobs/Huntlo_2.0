import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/jsonLd";
import {
  CONCERN_IDENTIFICATION,
  concernIdentificationMetadata,
} from "@/lib/solutions/concernIdentification";
import { CONCERN_IDENTIFICATION_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = concernIdentificationMetadata();

export default function ConcernIdentificationPage() {
  const config = CONCERN_IDENTIFICATION;

  return (
    <>
      <JsonLd
        data={[
          CONCERN_IDENTIFICATION_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}
