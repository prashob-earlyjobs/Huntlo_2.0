import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  PLATFORM_AI_ENGAGEMENT,
  PLATFORM_AI_ENGAGEMENT_PATH,
  platformAiEngagementMetadata,
} from "@/lib/platform/aiEngagement";

export const metadata: Metadata = platformAiEngagementMetadata();

export default function PlatformAiEngagementPage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(PLATFORM_AI_ENGAGEMENT_PATH)} />
      <PlatformModulePage config={PLATFORM_AI_ENGAGEMENT} />
    </>
  );
}
