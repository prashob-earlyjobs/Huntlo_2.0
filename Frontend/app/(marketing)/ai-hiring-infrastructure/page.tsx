import type { Metadata } from "next";

import { AiHiringInfrastructurePage } from "@/components/landing/ai-hiring-infrastructure/AiHiringInfrastructurePage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_HIRING_FAQS,
  AI_HIRING_INFRASTRUCTURE_SEO,
  aiHiringInfrastructureMetadata,
} from "@/lib/aiHiringInfrastructure";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = aiHiringInfrastructureMetadata();

const schemaName = schemaDisplayName(AI_HIRING_INFRASTRUCTURE_SEO.title);

export default function AiHiringInfrastructureRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/ai-hiring-infrastructure#webpage",
            url: "https://www.huntlo.ai/ai-hiring-infrastructure",
            name: schemaName,
            description: AI_HIRING_INFRASTRUCTURE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: schemaName, item: "https://www.huntlo.ai/ai-hiring-infrastructure" },
            ],
          }),
          faqPageJsonLd([...AI_HIRING_FAQS]),
        ]}
      />
      <AiHiringInfrastructurePage />
    </>
  );
}
