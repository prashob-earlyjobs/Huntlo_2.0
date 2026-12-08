import type { Metadata } from "next";

import { AiCandidateResponseIntelligencePage } from "@/components/landing/ai-candidate-response-intelligence/AiCandidateResponseIntelligencePage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_CANDIDATE_RESPONSE_INTELLIGENCE_FAQS,
  AI_CANDIDATE_RESPONSE_INTELLIGENCE_PATH,
  AI_CANDIDATE_RESPONSE_INTELLIGENCE_SEO,
  aiCandidateResponseIntelligenceMetadata,
} from "@/lib/aiCandidateResponseIntelligence";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiCandidateResponseIntelligenceMetadata();

export default function AiCandidateResponseIntelligenceRoutePage() {
  const pageUrl = absoluteUrl(AI_CANDIDATE_RESPONSE_INTELLIGENCE_PATH);
  const schemaName = schemaDisplayName(AI_CANDIDATE_RESPONSE_INTELLIGENCE_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_CANDIDATE_RESPONSE_INTELLIGENCE_SEO.description,
            serviceType: "candidate response intelligence",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_CANDIDATE_RESPONSE_INTELLIGENCE_FAQS]),
        ]}
      />
      <AiCandidateResponseIntelligencePage />
    </>
  );
}