import type { Metadata } from "next";

import { AiContractStaffingAutomationPage } from "@/components/landing/ai-contract-staffing-automation/AiContractStaffingAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_CONTRACT_STAFFING_AUTOMATION_FAQS,
  AI_CONTRACT_STAFFING_AUTOMATION_PATH,
  AI_CONTRACT_STAFFING_AUTOMATION_SEO,
  aiContractStaffingAutomationMetadata,
} from "@/lib/aiContractStaffingAutomation";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiContractStaffingAutomationMetadata();

export default function AiContractStaffingAutomationRoutePage() {
  const pageUrl = absoluteUrl(AI_CONTRACT_STAFFING_AUTOMATION_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(AI_CONTRACT_STAFFING_AUTOMATION_SEO.title),
            description: AI_CONTRACT_STAFFING_AUTOMATION_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "AI Contract Staffing Automation", item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_CONTRACT_STAFFING_AUTOMATION_FAQS]),
        ]}
      />
      <AiContractStaffingAutomationPage />
    </>
  );
}