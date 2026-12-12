import type { Metadata } from "next";

import { LegacyHuntloHomePage } from "@/components/huntlo/LegacyHuntloHomePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, homeOrganizationSoftwareGraphJsonLd } from "@/lib/jsonLd";
import { HOMEPAGE_VISIBLE_FAQS } from "@/lib/homepageVisibleFaqs";
import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const title = "Huntlo: Voice AI Infrastructure for Hiring & HR";
const description =
  "Huntlo's AI voice agents call, screen, schedule and follow up with candidates and employees in Hindi, English and regional languages, with recruiters in charge.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/",
  ogImage: OG_IMAGES.home,
  ogImageAlt: "Voice AI agents for hiring, onboarding and retention — Huntlo",
});

/** Site homepage — formerly served at `/new`. */
export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          homeOrganizationSoftwareGraphJsonLd(),
          faqPageJsonLd([...HOMEPAGE_VISIBLE_FAQS]),
        ]}
      />
      <LegacyHuntloHomePage />
    </>
  );
}
