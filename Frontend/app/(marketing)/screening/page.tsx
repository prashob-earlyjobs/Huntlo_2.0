import type { Metadata } from "next";

import { ScreeningPageContent } from "@/components/marketing/screening/ScreeningPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const title = "AI Candidate Screening by Phone Call | Huntlo";
const description =
  "Huntlo's AI voice agent calls every applicant, asks role-specific questions, checks availability and pay, then scores and shortlists with full transcripts.";
const schemaName = schemaDisplayName(title);

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.screening,
  ogImageAlt: "Lead with voice screening — Huntlo AI candidate screening by phone call",
  path: "/screening",
});

export default function ScreeningPage() {
  return (
    <>
      <JsonLd
        data={voiceProductGraphJsonLd({
          pageId: "https://www.huntlo.ai/screening#webpage",
          url: "https://www.huntlo.ai/screening",
          name: schemaName,
          description,
          breadcrumbs: [
            { name: "Home", item: "https://www.huntlo.ai/" },
            { name: schemaName, item: "https://www.huntlo.ai/screening" },
          ],
        })}
      />
      <ScreeningPageContent />
    </>
  );
}
