import type { Metadata } from "next";

import { AiContractStaffingAutomationPage } from "@/components/landing/ai-contract-staffing-automation/AiContractStaffingAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_CONTRACT_STAFFING_AUTOMATION_PATH,
  aiContractStaffingAutomationMetadata,
} from "@/lib/aiContractStaffingAutomation";

export const metadata: Metadata = aiContractStaffingAutomationMetadata();

export default function AiContractStaffingAutomationRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_CONTRACT_STAFFING_AUTOMATION_PATH)} />
      <AiContractStaffingAutomationPage />
    </>
  );
}