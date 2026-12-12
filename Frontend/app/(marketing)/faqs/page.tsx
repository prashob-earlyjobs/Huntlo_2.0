import type { Metadata } from "next";

import { FaqsPageContent } from "@/components/landing/FaqsPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQ_SECTIONS } from "@/lib/faqsContent";
import { flattenFaqSectionsForSchema, schemaDisplayName } from "@/lib/jsonLd";
import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const title = "Huntlo FAQ: Voice AI Hiring, Pricing & Integrations";
const description =
  "Answers on Huntlo's AI voice agents: languages, call quality, consent, integrations, pricing and how recruiters stay in control of hiring decisions.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.faqsVoice,
  ogImageAlt:
    "Huntlo FAQ: Voice AI Hiring, Pricing and Integrations visual with page headline and voice waveform",
  path: "/faqs",
});

export default function FaqsPage() {
  const faqs = flattenFaqSectionsForSchema(FAQ_SECTIONS);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "@id": "https://www.huntlo.ai/faqs#webpage",
              url: "https://www.huntlo.ai/faqs",
              name: schemaDisplayName(title),
              description,
              isPartOf: { "@id": "https://www.huntlo.ai/#website" },
              publisher: { "@id": "https://www.huntlo.ai/#organization" },
              mainEntity: faqs.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://www.huntlo.ai/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: schemaDisplayName(title),
                  item: "https://www.huntlo.ai/faqs",
                },
              ],
            },
          ],
        }}
      />
      <FaqsPageContent />
    </>
  );
}
