import type { Metadata } from "next";

import { ScreeningPageContent } from "@/components/marketing/screening/ScreeningPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";
import { SCREENING_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

const title = "AI Candidate Screening by Phone Call | Huntlo";
const description =
  "Huntlo's AI voice agent calls every applicant, asks role-specific questions, checks availability and pay, then scores and shortlists with full transcripts.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.screening,
  ogImageAlt: "AI Candidate Screening by Phone Call — Huntlo",
  path: "/screening",
});

export default function ScreeningPage() {
  return (
    <>
      <JsonLd data={SCREENING_JSON_LD as unknown as Record<string, unknown>} />
      <ScreeningPageContent />
    </>
  );
}
