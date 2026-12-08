import type { Metadata } from "next";

import { IndustryLandingPage } from "@/components/huntlo/industries/IndustryLandingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  STAFFING_RECRUITMENT,
  STAFFING_RECRUITMENT_SEO,
  staffingRecruitmentMetadata,
  staffingRecruitmentPageUrl,
} from "@/lib/industries/staffingRecruitment";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = staffingRecruitmentMetadata();

export default function StaffingRecruitmentPage() {
  const pageUrl = staffingRecruitmentPageUrl();
  const config = STAFFING_RECRUITMENT;
  const schemaName = schemaDisplayName(STAFFING_RECRUITMENT_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: STAFFING_RECRUITMENT_SEO.description,
            serviceType: "staffing agency software",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "Industries", item: absoluteUrl("/industries") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...config.faqs.items]),
        ]}
      />
      <IndustryLandingPage config={config} />
    </>
  );
}
