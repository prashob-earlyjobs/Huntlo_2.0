import type { Metadata } from "next";

import { AssessmentsPageContent } from "@/components/marketing/assessments/AssessmentsPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const PATH = "/assessments";
const title = "AI Candidate Assessments & Skill Scoring | Huntlo";
const description =
  "Run role-based assessments after an AI voice screen, score candidates on the same rubric and move qualified talent into interviews with clear skill signals.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.assessments,
  ogImageAlt: "AI Candidate Assessments & Skill Scoring — Huntlo",
  path: PATH,
});

export default function AssessmentsPage() {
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
      <AssessmentsPageContent />
    </>
  );
}