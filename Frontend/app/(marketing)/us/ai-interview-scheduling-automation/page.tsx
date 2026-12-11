import type { Metadata } from "next";

import { AiInterviewSchedulingAutomationPage } from "@/components/landing/ai-interview-scheduling-automation/AiInterviewSchedulingAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_INTERVIEW_SCHEDULING_AUTOMATION_PATH,
  aiInterviewSchedulingAutomationMetadata,
} from "@/lib/aiInterviewSchedulingAutomation";

export const metadata: Metadata = aiInterviewSchedulingAutomationMetadata();

export default function AiInterviewSchedulingAutomationRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_INTERVIEW_SCHEDULING_AUTOMATION_PATH)} />
      <AiInterviewSchedulingAutomationPage />
    </>
  );
}