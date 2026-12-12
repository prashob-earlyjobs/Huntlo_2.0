import type { Metadata } from "next";

import { ContactPageContent } from "@/components/landing/ContactPageContent";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNav } from "@/components/landing/LandingNav";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageMetadata } from "@/lib/marketingPages";
import { CONTACT_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = marketingPageMetadata("contact");

export default function ContactPage() {
  return (
    <div className="landing-page selection:bg-[#2563EB] selection:text-[#c1cfff]">
      <JsonLd data={CONTACT_JSON_LD as unknown as Record<string, unknown>} />
      <LandingNav />

      <main className="bg-white px-4 py-12 md:px-8 md:py-16 lg:px-12">
        <div className="mx-auto w-full max-w-[600px] lg:max-w-5xl">
          <div className="max-w-[600px]">
            <h1 className="text-3xl font-bold tracking-tight text-[#141b2b] md:text-4xl">
              Contact Huntlo About AI Voice Agents for Hiring
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#434654] md:text-lg">
              Talk to Huntlo about AI voice agents for hiring and HR, demos, partnerships or support.
              Our team in Bangalore usually replies within one business day—or book a demo or start a
              free trial when you are ready.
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