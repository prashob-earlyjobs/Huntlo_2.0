import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNav } from "@/components/landing/LandingNav";
import { LandingPricingSection } from "@/components/landing/LandingPricingSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { schemaDisplayName, voiceOfferGraphJsonLd } from "@/lib/jsonLd";
import { fetchPublicPricingPlans } from "@/lib/pricingPlans";
import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const title = "Huntlo Pricing for AI Voice Agents | Huntlo";
const description =
  "Simple pricing for Huntlo AI voice agents. Start with a 7-day free trial. Call, screen and follow up at scale in Hindi, English and regional languages.";
const schemaName = schemaDisplayName(title);

export const metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.pricingVoice,
  ogImageAlt: "Huntlo Pricing for AI Voice Agents",
  path: "/pricing",
});

export default async function PricingPage() {
  const pricingPlans = await fetchPublicPricingPlans();

  return (
    <div className="landing-page selection:bg-[#0050cb] selection:text-[#c1cfff]">
      <JsonLd
        data={voiceOfferGraphJsonLd({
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
        <LandingPricingSection pricingPlans={pricingPlans} />
      </main>
      <LandingFooter />
    </div>
  );
}
