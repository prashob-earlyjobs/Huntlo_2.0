import { DemoPageContent } from "@/components/landing/DemoPageContent";
import { MarketingPageShell } from "@/components/landing/MarketingPageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { videoObjectJsonLd, webPageGraphJsonLd } from "@/lib/jsonLd";
import { MARKETING_PAGES, marketingPageMetadata } from "@/lib/marketingPages";
import { absoluteUrl, OG_IMAGES, SITE_URL } from "@/lib/siteMetadata";

const page = MARKETING_PAGES.demo;
const DEMO_H1 = "Watch the Huntlo Demo: AI Voice Agents in Action";
const DEMO_VIDEO_ID = "wUob2ZudG_0";
const pageUrl = absoluteUrl(page.path);

export const metadata = marketingPageMetadata("demo");

export default function DemoPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: DEMO_H1,
            description: page.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: DEMO_H1, item: pageUrl },
            ],
          }),
          videoObjectJsonLd({
            name: "Huntlo AI Voice Agent Demo",
            description: page.description,
            thumbnailUrl: OG_IMAGES.demoVoice,
            embedUrl: `https://www.youtube.com/embed/${DEMO_VIDEO_ID}`,
            contentUrl: `https://www.youtube.com/watch?v=${DEMO_VIDEO_ID}`,
          }),
        ]}
      />
      <MarketingPageShell
        eyebrow={page.eyebrow}
        title={DEMO_H1}
        description={page.description}
        aiAskTopic="booking a Huntlo AI voice agent demo"
        aiAskPrompt={`Explain how to book a Huntlo AI voice agent demo at ${SITE_URL}/demo: what candidates hear in Hindi, English and regional language screening calls, the 7-day free trial, and what recruiters control.`}
      >
        <DemoPageContent />
      </MarketingPageShell>
    </>
  );
}
