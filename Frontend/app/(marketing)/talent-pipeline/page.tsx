import type { Metadata } from "next";

import { TalentPipelinePage } from "@/components/landing/talent-pipeline/TalentPipelinePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  TALENT_PIPELINE_FAQS,
  TALENT_PIPELINE_PATH,
  TALENT_PIPELINE_SEO,
  talentPipelineMetadata,
} from "@/lib/talentPipeline";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = talentPipelineMetadata();

export default function TalentPipelineRoutePage() {
  const pageUrl = absoluteUrl(TALENT_PIPELINE_PATH);
  const schemaName = schemaDisplayName(TALENT_PIPELINE_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: TALENT_PIPELINE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...TALENT_PIPELINE_FAQS]),
        ]}
      />
      <TalentPipelinePage />
    </>
  );
}