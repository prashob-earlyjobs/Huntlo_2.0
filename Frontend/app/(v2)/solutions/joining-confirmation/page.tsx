import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  JOINING_CONFIRMATION,
  JOINING_CONFIRMATION_CAPABILITY_STATUS,
  JOINING_CONFIRMATION_SEO,
  joiningConfirmationMetadata,
  joiningConfirmationPageUrl,
} from "@/lib/agents/joiningConfirmation";
import { isIndexableCapability } from "@/lib/agents/types";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = joiningConfirmationMetadata();

export default function SolutionsJoiningConfirmationPage() {
  const pageUrl = joiningConfirmationPageUrl();
  const indexable = isIndexableCapability(
    JOINING_CONFIRMATION_CAPABILITY_STATUS
  );
  const config = JOINING_CONFIRMATION;

  return (
    <>
      {indexable ? (
        <JsonLd
          data={[
            voiceServiceGraphJsonLd({
              pageId: `${pageUrl}#webpage`,
              url: pageUrl,
              name: schemaDisplayName(JOINING_CONFIRMATION_SEO.title),
              description: JOINING_CONFIRMATION_SEO.description,
              serviceType: "joining confirmation",
              breadcrumbs: [
                { name: "Home", item: absoluteUrl("/") },
                { name: "Solutions", item: absoluteUrl("/solutions/ai-onboarding-agents") },
                {
                  name: "AI Joining Confirmation Calls for New Hires",
                  item: pageUrl,
                },
              ],
            }),
            faqPageJsonLd([...config.faqs]),
          ]}
        />
      ) : null}
      <ScreeningWorkflowPage config={config} />
    </>
  );
}
