import type { Metadata } from "next";

import { GccRecruitmentSoftwarePage } from "@/components/landing/gcc-recruitment-software/GccRecruitmentSoftwarePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  GCC_RECRUITMENT_SOFTWARE_FAQS,
  GCC_RECRUITMENT_SOFTWARE_PATH,
  GCC_RECRUITMENT_SOFTWARE_SEO,
  gccRecruitmentSoftwareMetadata,
} from "@/lib/gccRecruitmentSoftware";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = gccRecruitmentSoftwareMetadata();

export default function GccRecruitmentSoftwareRoutePage() {
  const pageUrl = absoluteUrl(GCC_RECRUITMENT_SOFTWARE_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(GCC_RECRUITMENT_SOFTWARE_SEO.title),
            description: GCC_RECRUITMENT_SOFTWARE_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "GCC Recruitment Software", item: pageUrl },
            ],
          }),
          faqPageJsonLd([...GCC_RECRUITMENT_SOFTWARE_FAQS]),
        ]}
      />
      <GccRecruitmentSoftwarePage />
    </>
  );
}