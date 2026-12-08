import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNav } from "@/components/landing/LandingNav";
import { PlatformHubContent } from "@/components/landing/platform-category/PlatformSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  PLATFORM_HUB_FAQS,
  PLATFORM_HUB_GEO,
  PLATFORM_HUB_SEO,
  platformHubMetadata,
} from "@/lib/platformHub";

export const metadata = platformHubMetadata();

const schemaName = schemaDisplayName(PLATFORM_HUB_SEO.title);

export default function PlatformPage() {
  return (
    <div className="landing-page selection:bg-[#0050cb] selection:text-[#c1cfff]">
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/platform#webpage",
            url: "https://www.huntlo.ai/platform",
            name: schemaName,
            description: PLATFORM_HUB_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: schemaName, item: "https://www.huntlo.ai/platform" },
            ],
          }),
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
