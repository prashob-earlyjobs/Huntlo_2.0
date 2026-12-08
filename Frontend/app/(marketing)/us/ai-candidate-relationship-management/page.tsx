import type { Metadata } from "next";

import { AiCandidateRelationshipManagementPage } from "@/components/landing/ai-candidate-relationship-management/AiCandidateRelationshipManagementPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_CANDIDATE_RELATIONSHIP_MANAGEMENT_FAQS,
  AI_CANDIDATE_RELATIONSHIP_MANAGEMENT_PATH,
  AI_CANDIDATE_RELATIONSHIP_MANAGEMENT_SEO,
  aiCandidateRelationshipManagementMetadata,
} from "@/lib/aiCandidateRelationshipManagement";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiCandidateRelationshipManagementMetadata();

const schemaName = schemaDisplayName(AI_CANDIDATE_RELATIONSHIP_MANAGEMENT_SEO.title);

export default function AiCandidateRelationshipManagementRoutePage() {
  const pageUrl = absoluteUrl(AI_CANDIDATE_RELATIONSHIP_MANAGEMENT_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_CANDIDATE_RELATIONSHIP_MANAGEMENT_SEO.description,
            serviceType: "candidate relationship management",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_CANDIDATE_RELATIONSHIP_MANAGEMENT_FAQS]),
        ]}
      />
      <AiCandidateRelationshipManagementPage />
    </>
  );
}