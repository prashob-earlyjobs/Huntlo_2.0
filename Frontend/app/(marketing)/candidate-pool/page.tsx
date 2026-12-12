import type { Metadata } from "next";

import { CandidatePoolPageContent } from "@/components/marketing/candidate-pool/CandidatePoolPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const PATH = "/candidate-pool";
const title = "Candidate Pool & Talent Pipelines | Huntlo";
const description =
  "Save candidates from sourcing, organise them into pipelines and re-engage the whole pool with AI voice calls, WhatsApp or email in one click.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.candidatePool,
  ogImageAlt: "Candidate Pool & Talent Pipelines — Huntlo",
  path: PATH,
});

export default function CandidatePoolPage() {
  const pageUrl = absoluteUrl(PATH);
  const schemaName = schemaDisplayName(title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
        ]}
      />
      <CandidatePoolPageContent />
    </>
  );
}