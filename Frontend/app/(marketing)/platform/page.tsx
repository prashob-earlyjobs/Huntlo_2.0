import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNav } from "@/components/landing/LandingNav";
import { PlatformHubContent } from "@/components/landing/platform-category/PlatformSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/jsonLd";
import {
  PLATFORM_HUB_FAQS,
  PLATFORM_HUB_GEO,
  platformHubMetadata,
} from "@/lib/platformHub";
import { PLATFORM_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata = platformHubMetadata();

export default function PlatformPage() {
  return (
    <div className="landing-page selection:bg-[#0050cb] selection:text-[#c1cfff]">
      <JsonLd
        data={[
          PLATFORM_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...PLATFORM_HUB_FAQS]),
        ]}
      />
      <LandingNav />
      <main>
        <PlatformHubContent />
      </main>
      <LandingFooter aiAskPrompt={PLATFORM_HUB_GEO.askPrompt} aiAskTopic={PLATFORM_HUB_GEO.askTopic} />
    </div>
  );
}
