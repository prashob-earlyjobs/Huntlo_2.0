import type { Metadata } from "next";

import { FaqsPageContent } from "@/components/landing/FaqsPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQ_SECTIONS } from "@/lib/faqsContent";
import { breadcrumbJsonLd, faqPageJsonLd, flattenFaqSectionsForSchema } from "@/lib/jsonLd";
import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const title = "Huntlo FAQs: AI Voice Agents for Hiring";
const description =
  "Answers to common questions about Huntlo AI voice agents, languages, pricing, ATS integration, transcripts and how recruiters stay in control.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.faqsVoice,
  ogImageAlt: "Huntlo FAQs: AI Voice Agents for Hiring",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd
        data={[
          faqPageJsonLd(flattenFaqSectionsForSchema(FAQ_SECTIONS)),
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "FAQs", href: "/faqs" },
          ]),
        ]}
      />
      <FaqsPageContent />
    </>
  );
}
