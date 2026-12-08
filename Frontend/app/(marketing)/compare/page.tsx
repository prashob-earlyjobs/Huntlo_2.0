import type { Metadata } from "next";
import Link from "next/link";

import { ComparisonHubPage } from "@/components/landing/ComparisonHubPage";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNav } from "@/components/landing/LandingNav";
import { JsonLd } from "@/components/seo/JsonLd";
import { COMPARISON_HUB_ENTRIES } from "@/lib/comparisons";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/jsonLd";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const PAGE_PATH = "/compare";
const title = "Compare Huntlo Voice AI vs Recruiting Platforms";
const description =
  "Compare Huntlo AI voice agents with recruiting platforms. See screening calls, transcripts, Hindi and English support, and recruiter-in-charge workflows.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.compareHub,
  ogImageAlt: "Compare Huntlo Voice AI vs recruiting platforms",
  path: PAGE_PATH,
});

export default function CompareIndexPage() {
  const pageUrl = absoluteUrl(PAGE_PATH);
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Compare", href: PAGE_PATH },
  ];

  const jsonLdBlocks = [
    breadcrumbJsonLd(breadcrumbItems),
    collectionPageJsonLd({
      name: title,
      description,
      url: pageUrl,
      items: COMPARISON_HUB_ENTRIES.map((entry) => ({
        name: `Huntlo AI vs ${entry.name}`,
        href: entry.href,
      })),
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
