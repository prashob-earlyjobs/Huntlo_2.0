import type { Metadata } from "next";

import { AiRecruiterHandoffAutomationPage } from "@/components/landing/ai-recruiter-handoff-automation/AiRecruiterHandoffAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITER_HANDOFF_AUTOMATION_FAQS,
  AI_RECRUITER_HANDOFF_AUTOMATION_PATH,
  AI_RECRUITER_HANDOFF_AUTOMATION_SEO,
  aiRecruiterHandoffAutomationMetadata,
} from "@/lib/aiRecruiterHandoffAutomation";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruiterHandoffAutomationMetadata();

const schemaName = schemaDisplayName(AI_RECRUITER_HANDOFF_AUTOMATION_SEO.title);

export default function AiRecruiterHandoffAutomationRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITER_HANDOFF_AUTOMATION_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITER_HANDOFF_AUTOMATION_SEO.description,
            serviceType: "recruiter handoff automation",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITER_HANDOFF_AUTOMATION_FAQS]),
        ]}
      />
      <AiRecruiterHandoffAutomationPage />
    </>
  );
}