import type { Metadata } from "next";

import { RecruitingAgentsPage } from "@/components/landing/recruiting-agents/RecruitingAgentsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  RECRUITING_AGENTS_PATH,
  recruitingAgentsMetadata,
} from "@/lib/recruitingAgents";

export const metadata: Metadata = recruitingAgentsMetadata();

export default function RecruitingAgentsRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(RECRUITING_AGENTS_PATH)} />
      <RecruitingAgentsPage />
    </>
  );
}
