import type { Metadata } from "next";

import { AiVoiceSecurityFacilityStaffingPage } from "@/components/landing/ai-voice-security-facility-staffing/AiVoiceSecurityFacilityStaffingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_SECURITY_FACILITY_STAFFING_FAQS,
  AI_VOICE_SECURITY_FACILITY_STAFFING_PATH,
  AI_VOICE_SECURITY_FACILITY_STAFFING_SEO,
  aiVoiceSecurityFacilityStaffingMetadata,
} from "@/lib/aiVoiceSecurityFacilityStaffing";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiVoiceSecurityFacilityStaffingMetadata();

const schemaName = schemaDisplayName(AI_VOICE_SECURITY_FACILITY_STAFFING_SEO.title);

export default function AiVoiceSecurityFacilityStaffingRoutePage() {
  const pageUrl = absoluteUrl(AI_VOICE_SECURITY_FACILITY_STAFFING_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_VOICE_SECURITY_FACILITY_STAFFING_SEO.description,
            serviceType: "AI voice screening for security and facilities",
            areaServed: "India",
            availableLanguage: ["en", "hi"],
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "India", item: absoluteUrl("/in/ai-recruiting-agent") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_SECURITY_FACILITY_STAFFING_FAQS]),
        ]}
      />
      <AiVoiceSecurityFacilityStaffingPage />
    </>
  );
}
