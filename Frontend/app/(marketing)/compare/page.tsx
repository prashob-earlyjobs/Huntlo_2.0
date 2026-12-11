import type { Metadata } from "next";
import Link from "next/link";

import { ComparisonHubPage } from "@/components/landing/ComparisonHubPage";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNav } from "@/components/landing/LandingNav";
import { JsonLd } from "@/components/seo/JsonLd";
import { COMPARISON_HUB_ENTRIES } from "@/lib/comparisons";
import { collectionPageGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const PAGE_PATH = "/compare";
const title = "Huntlo vs Voice AI & AI Recruiting Platforms (2026)";
const description =
  "Compare Huntlo with Hunar.ai, Bolna, Blue Machines, HeyMilo, Paradox, hireEZ and 25+ others on voice screening, languages, workflows and pricing.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.compareHub,
  ogImageAlt: "Huntlo vs Voice AI & AI Recruiting Platforms (2026)",
  path: PAGE_PATH,
});

export default function CompareIndexPage() {
  const pageUrl = absoluteUrl(PAGE_PATH);

  const jsonLdBlocks = [
    collectionPageGraphJsonLd({
      pageId: "https://www.huntlo.ai/compare#webpage",
      url: pageUrl,
      name: title,
      description,
      items: COMPARISON_HUB_ENTRIES.map((entry) => ({
        name: `Huntlo vs ${entry.name}`,
        url: absoluteUrl(entry.href),
      })),
      breadcrumbs: [
        { name: "Home", item: absoluteUrl("/") },
        { name: title, item: pageUrl },
      ],
    }),
  ];

  return (
    <div className="landing-page selection:bg-[#0050cb] selection:text-[#c1cfff]">
      <JsonLd data={jsonLdBlocks} />
      <LandingNav />

      <main className="px-4 py-8 md:px-8 md:py-12 lg:px-12">
        <ComparisonHubPage />
        <section className="mx-auto mt-10 max-w-5xl">
          <h2 className="text-lg font-bold tracking-tight text-[#141b2b]">
            Explore Huntlo Voice AI
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {[
              { label: "AI Voice Recruiter", href: "/ai-voice-recruiter" },
              { label: "Platform Voice AI", href: "/platform/voice-ai" },
              { label: "AI Voice Interviews", href: "/capabilities/ai-voice-interviews" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex rounded-full border border-[#c3c6d6]/50 bg-white px-4 py-2 text-sm font-semibold text-[#141b2b] transition-colors hover:border-[#0050cb]/30 hover:text-[#0050cb]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <LandingFooter showAiAskBand />
    </div>
  );
}
