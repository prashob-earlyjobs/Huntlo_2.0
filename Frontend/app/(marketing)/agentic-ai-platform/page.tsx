import type { Metadata } from "next";

import { AgenticAiPlatformPage } from "@/components/landing/agentic-ai-platform/AgenticAiPlatformPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AGENTIC_AI_PLATFORM_PATH,
  agenticAiPlatformMetadata,
} from "@/lib/agenticAiPlatform";

export const metadata: Metadata = agenticAiPlatformMetadata();

export default function AgenticAiPlatformRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AGENTIC_AI_PLATFORM_PATH)} />
      <AgenticAiPlatformPage />
    </>
  );
}
