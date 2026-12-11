import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  PLATFORM_VOICE,
  PLATFORM_VOICE_SEO,
  platformVoiceMetadata,
} from "@/lib/platform/voice-ai";

export const metadata: Metadata = platformVoiceMetadata();

export default function PlatformVoicePage() {
  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/platform/voice-ai#webpage",
            url: "https://www.huntlo.ai/platform/voice-ai",
            name: "Voice AI Infrastructure for Hiring & HR Teams",
            description: PLATFORM_VOICE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "Platform", item: "https://www.huntlo.ai/platform" },
              {
                name: "Voice AI Infrastructure for Hiring & HR Teams",
                item: "https://www.huntlo.ai/platform/voice-ai",
              },
            ],
          }),
          faqPageJsonLd([...PLATFORM_VOICE.faqs]),
        ]}
      />
      <PlatformModulePage config={PLATFORM_VOICE} />
    </>
  );
}
