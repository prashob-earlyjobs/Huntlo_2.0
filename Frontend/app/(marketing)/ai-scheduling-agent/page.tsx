import type { Metadata } from "next";

import { AiSchedulingAgentPage } from "@/components/landing/ai-scheduling-agent/AiSchedulingAgentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_SCHEDULING_AGENT_PATH,
  aiSchedulingAgentMetadata,
} from "@/lib/aiSchedulingAgent";

export const metadata: Metadata = aiSchedulingAgentMetadata();

export default function AiSchedulingAgentRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_SCHEDULING_AGENT_PATH)} />
      <AiSchedulingAgentPage />
    </>
  );
}
