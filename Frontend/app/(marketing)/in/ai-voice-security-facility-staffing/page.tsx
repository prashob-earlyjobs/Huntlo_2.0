import type { Metadata } from "next";

import { AiVoiceSecurityFacilityStaffingPage } from "@/components/landing/ai-voice-security-facility-staffing/AiVoiceSecurityFacilityStaffingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_VOICE_SECURITY_FACILITY_STAFFING_PATH,
  aiVoiceSecurityFacilityStaffingMetadata,
} from "@/lib/aiVoiceSecurityFacilityStaffing";

export const metadata: Metadata = aiVoiceSecurityFacilityStaffingMetadata();

export default function AiVoiceSecurityFacilityStaffingRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_VOICE_SECURITY_FACILITY_STAFFING_PATH)} />
      <AiVoiceSecurityFacilityStaffingPage />
    </>
  );
}
