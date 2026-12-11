import type { Metadata } from "next";

import { AiRecruitingAgentsPage } from "@/components/landing/ai-recruiting-agents/AiRecruitingAgentsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_RECRUITING_AGENTS_PATH,
  aiRecruitingAgentsMetadata,
} from "@/lib/aiRecruitingAgents";

export const metadata: Metadata = aiRecruitingAgentsMetadata();

export default function AiRecruitingAgentsRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_RECRUITING_AGENTS_PATH)} />
      <AiRecruitingAgentsPage />
    </>
  );
}