import type { Metadata } from "next";

import { FollowUpAutomationPage } from "@/components/landing/follow-up-automation/FollowUpAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  FOLLOW_UP_AUTOMATION_PATH,
  followUpAutomationMetadata,
} from "@/lib/followUpAutomation";

export const metadata: Metadata = followUpAutomationMetadata();

export default function FollowUpAutomationRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(FOLLOW_UP_AUTOMATION_PATH)} />
      <FollowUpAutomationPage />
    </>
  );
}
