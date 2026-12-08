import type { Metadata } from "next";

import { FollowUpAutomationPage } from "@/components/landing/follow-up-automation/FollowUpAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  FOLLOW_UP_AUTOMATION_FAQS,
  FOLLOW_UP_AUTOMATION_PATH,
  FOLLOW_UP_AUTOMATION_SEO,
  followUpAutomationMetadata,
} from "@/lib/followUpAutomation";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = followUpAutomationMetadata();

export default function FollowUpAutomationRoutePage() {
  const pageUrl = absoluteUrl(FOLLOW_UP_AUTOMATION_PATH);
  const schemaName = schemaDisplayName(FOLLOW_UP_AUTOMATION_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: FOLLOW_UP_AUTOMATION_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...FOLLOW_UP_AUTOMATION_FAQS]),
        ]}
      />
      <FollowUpAutomationPage />
    </>
  );
}
