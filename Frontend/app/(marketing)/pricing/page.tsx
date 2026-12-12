import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNav } from "@/components/landing/LandingNav";
import { LandingPricingSection } from "@/components/landing/LandingPricingSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { pricingPlansGraphJsonLd, schemaDisplayName } from "@/lib/jsonLd";
import { fetchPublicPricingPlans } from "@/lib/pricingPlans";
import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const title = "Huntlo Pricing: AI Voice Agent Plans";
const description =
  "Start free for 7 days, then Growth from $99 a month or custom Enterprise plans for high-volume AI voice screening, scheduling and follow-up calls.";
const h1 = "Huntlo Pricing for AI Voice Agents";
const schemaName = schemaDisplayName(title);

export const metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.pricingVoice,
  ogImageAlt:
    "Huntlo Pricing: AI Voice Agent Plans with page headline, 7-day trial and Growth pricing, plus a voice waveform",
  path: "/pricing",
});

export default async function PricingPage() {
  const pricingPlans = await fetchPublicPricingPlans();

  return (
    <div className="landing-page selection:bg-[#0050cb] selection:text-[#c1cfff]">
      <JsonLd
        data={pricingPlansGraphJsonLd({
          pageId: "https://www.huntlo.ai/pricing#webpage",
          url: "https://www.huntlo.ai/pricing",
          name: schemaName,
          description,
          breadcrumbs: [
            { name: "Home", item: "https://www.huntlo.ai/" },
            { name: schemaName, item: "https://www.huntlo.ai/pricing" },
          ],
        })}
      />
      <LandingNav />
      <main>
        <LandingPricingSection
          pricingPlans={pricingPlans}
          showPlanContext
          heading={h1}
        />
      </main>
      <LandingFooter />
    </div>
  );
}
