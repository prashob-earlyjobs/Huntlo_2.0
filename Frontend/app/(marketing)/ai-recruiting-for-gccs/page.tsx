import type { Metadata } from "next";

import { AiRecruitingForGccsPage } from "@/components/landing/ai-recruiting-for-gccs/AiRecruitingForGccsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITING_FOR_GCCS_FAQS,
  aiRecruitingForGccsMetadata,
} from "@/lib/aiRecruitingForGccs";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { AI_RECRUITING_FOR_GCCS_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = aiRecruitingForGccsMetadata();

export default function AiRecruitingForGccsRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          AI_RECRUITING_FOR_GCCS_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...AI_RECRUITING_FOR_GCCS_FAQS]),
        ]}
      />
      <AiRecruitingForGccsPage />
    </>
  );
}
