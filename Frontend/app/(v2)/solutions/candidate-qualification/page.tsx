import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import {
  CANDIDATE_QUALIFICATION,
  CANDIDATE_QUALIFICATION_SEO,
  candidateQualificationMetadata,
} from "@/lib/solutions/candidateQualification";

export const metadata: Metadata = candidateQualificationMetadata();

const schemaName = schemaDisplayName(CANDIDATE_QUALIFICATION_SEO.title);

export default function CandidateQualificationPage() {
  const config = CANDIDATE_QUALIFICATION;

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: "https://www.huntlo.ai/solutions/candidate-qualification#webpage",
            url: "https://www.huntlo.ai/solutions/candidate-qualification",
            name: schemaName,
            description: CANDIDATE_QUALIFICATION_SEO.description,
            serviceType: "AI candidate qualification with voice screening",
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "Solutions", item: "https://www.huntlo.ai/solutions/ai-hiring-agents" },
              {
                name: "AI Hiring Agents",
                item: "https://www.huntlo.ai/solutions/ai-hiring-agents",
              },
              {
                name: schemaName,
                item: "https://www.huntlo.ai/solutions/candidate-qualification",
              },
            ],
          }),
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}