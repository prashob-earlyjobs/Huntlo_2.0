import type { Metadata } from "next";

import { InterviewPageContent } from "@/components/marketing/interview/InterviewPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const PATH = "/interview";
const title = "AI Interview Coordination & Feedback | Huntlo";
const description =
  "Coordinate interviews, remind candidates by AI voice call, collect structured panel feedback and move hiring decisions forward without chasing anyone.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.interview,
  ogImageAlt: "AI Interview Coordination & Feedback — Huntlo",
  path: PATH,
});

export default function InterviewPage() {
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
      <InterviewPageContent />
    </>
  );
}