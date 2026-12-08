import type { Metadata } from "next";

import { ContactPageContent } from "@/components/landing/ContactPageContent";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNav } from "@/components/landing/LandingNav";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, contactPageJsonLd, schemaDisplayName } from "@/lib/jsonLd";
import { MARKETING_PAGES, marketingPageMetadata } from "@/lib/marketingPages";

const page = MARKETING_PAGES.contact;

export const metadata: Metadata = marketingPageMetadata("contact");

export default function ContactPage() {
  const title = page.title;
  const description = page.description;

  return (
    <div className="landing-page selection:bg-[#2563EB] selection:text-[#c1cfff]">
      <JsonLd
        data={[
          contactPageJsonLd({
            name: schemaDisplayName(title),
            description,
            url: page.path,
            aboutName: "Huntlo AI voice agents for hiring",
          }),
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "Contact", href: page.path },
          ]),
        ]}
      />
      <LandingNav />

      <main className="bg-white px-4 py-12 md:px-8 md:py-16 lg:px-12">
        <div className="mx-auto w-full max-w-[600px] lg:max-w-5xl">
          <div className="max-w-[600px]">
            <h1 className="text-3xl font-bold tracking-tight text-[#141b2b] md:text-4xl">
              Let&apos;s Talk.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#434654] md:text-lg">
              Have a question about Huntlo AI voice agents for screening, scheduling and follow-ups?
              Share a few details and our team will get back to you—or book a demo or start a free trial
              when you are ready.
            </p>
          </div>
          <ContactPageContent />
        </div>
      </main>

      <LandingFooter
        showAiAskBand
        aiAskTopic="contacting Huntlo"
        aiAskPrompt="How can I contact Huntlo for product enquiries, demos, partnerships or support?"
      />
    </div>
  );
}