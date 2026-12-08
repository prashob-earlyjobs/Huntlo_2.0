import type { Metadata } from "next";

import { AssessmentEnginePage } from "@/components/landing/assessment-engine/AssessmentEnginePage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ASSESSMENT_ENGINE_FAQS,
  ASSESSMENT_ENGINE_PATH,
  ASSESSMENT_ENGINE_SEO,
  assessmentEngineMetadata,
} from "@/lib/assessmentEngine";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = assessmentEngineMetadata();

export default function AssessmentEngineRoutePage() {
  const pageUrl = absoluteUrl(ASSESSMENT_ENGINE_PATH);
  const schemaName = schemaDisplayName(ASSESSMENT_ENGINE_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: ASSESSMENT_ENGINE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...ASSESSMENT_ENGINE_FAQS]),
        ]}
      />
      <AssessmentEnginePage />
    </>
  );
}