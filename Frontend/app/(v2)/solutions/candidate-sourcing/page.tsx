import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import {
  CANDIDATE_SOURCING,
  CANDIDATE_SOURCING_SEO,
  candidateSourcingMetadata,
} from "@/lib/solutions/candidateSourcing";

export const metadata: Metadata = candidateSourcingMetadata();

const schemaName = schemaDisplayName(CANDIDATE_SOURCING_SEO.title);

export default function CandidateSourcingPage() {
  const config = CANDIDATE_SOURCING;

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: "https://www.huntlo.ai/platform/ai-sourcing#webpage",
            url: "https://www.huntlo.ai/platform/ai-sourcing",
            name: schemaName,
            description: CANDIDATE_SOURCING_SEO.description,
            serviceType: "AI candidate sourcing with voice outreach",
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "Solutions", item: "https://www.huntlo.ai/solutions/ai-hiring-agents" },
              {
                name: "AI Hiring Agents",
                item: "https://www.huntlo.ai/solutions/ai-hiring-agents",
              },
              {
                name: schemaName,
                item: "https://www.huntlo.ai/solutions/candidate-sourcing",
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