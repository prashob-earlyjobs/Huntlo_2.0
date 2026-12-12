import type { Metadata } from "next";
import Link from "next/link";

import { AboutPageContent } from "@/components/landing/AboutPageContent";
import { MarketingPageShell } from "@/components/landing/MarketingPageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { aboutPageGraphJsonLd, schemaDisplayName } from "@/lib/jsonLd";
import { MARKETING_PAGES } from "@/lib/marketingPages";
import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const page = MARKETING_PAGES.about;
const title = "About Huntlo: Voice AI for Hiring, Built in India";
const description =
  "Huntlo builds AI voice agents for hiring, onboarding and retention. Built in Bangalore by the team behind EarlyJobs, for agencies, enterprises and GCCs.";
const schemaName = schemaDisplayName(title);

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.aboutVoice,
  ogImageAlt: "About Huntlo: Voice AI for Hiring, Built in India",
  path: page.path,
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={aboutPageGraphJsonLd({
          pageId: "https://www.huntlo.ai/about#webpage",
          url: "https://www.huntlo.ai/about",
          name: schemaName,
          description,
          breadcrumbs: [
            { name: "Home", item: "https://www.huntlo.ai/" },
            { name: "About Huntlo", item: "https://www.huntlo.ai/about" },
          ],
        })}
      />
      <MarketingPageShell eyebrow={page.eyebrow} title={page.title} description={page.description}>
        <AboutPageContent />
        <div className="mt-10">
          <h2 className="text-lg font-bold text-[#141b2b]">Explore Huntlo Voice AI</h2>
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
        </div>
      </MarketingPageShell>
    </>
  );
}
