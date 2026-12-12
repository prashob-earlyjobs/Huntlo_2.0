import type { Metadata } from "next";

import { IndustryLandingPage } from "@/components/huntlo/industries/IndustryLandingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  STAFFING_RECRUITMENT,
  staffingRecruitmentMetadata,
} from "@/lib/industries/staffingRecruitment";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { INDUSTRIES_STAFFING_RECRUITMENT_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = staffingRecruitmentMetadata();

export default function StaffingRecruitmentPage() {
  const config = STAFFING_RECRUITMENT;

  return (
    <>
      <JsonLd
        data={[
          INDUSTRIES_STAFFING_RECRUITMENT_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...config.faqs.items]),
        ]}
      />
      <IndustryLandingPage config={config} />
    </>
  );
}
