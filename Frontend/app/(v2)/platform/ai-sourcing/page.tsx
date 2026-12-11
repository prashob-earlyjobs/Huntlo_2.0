import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  PLATFORM_AI_SOURCING,
  PLATFORM_AI_SOURCING_PATH,
  platformAiSourcingMetadata,
} from "@/lib/platform/aiSourcing";

export const metadata: Metadata = platformAiSourcingMetadata();

export default function PlatformAiSourcingPage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(PLATFORM_AI_SOURCING_PATH)} />
      <PlatformModulePage config={PLATFORM_AI_SOURCING} />
    </>
  );
}
