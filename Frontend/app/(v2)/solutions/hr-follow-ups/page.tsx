import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { HR_FOLLOW_UPS, hrFollowUpsMetadata } from "@/lib/solutions/hrFollowUps";
import { HR_FOLLOW_UPS_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = hrFollowUpsMetadata();

export default function HrFollowUpsPage() {
  const config = HR_FOLLOW_UPS;

  return (
    <>
      <JsonLd
        data={[
          HR_FOLLOW_UPS_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}
