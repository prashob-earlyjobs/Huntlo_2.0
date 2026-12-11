import type { Metadata } from "next";

import { MultilingualRecruitmentPage } from "@/components/landing/multilingual-recruitment/MultilingualRecruitmentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  MULTILINGUAL_RECRUITMENT_FAQS,
  MULTILINGUAL_RECRUITMENT_PATH,
  MULTILINGUAL_RECRUITMENT_SEO,
  multilingualRecruitmentMetadata,
} from "@/lib/multilingualRecruitment";
import { breadcrumbJsonLd, faqPageJsonLd, featureSoftwareApplicationJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { absoluteUrl, OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = multilingualRecruitmentMetadata();

export default function MultilingualRecruitmentRoutePage() {
  const pageUrl = absoluteUrl(MULTILINGUAL_RECRUITMENT_PATH);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            name: schemaDisplayName(MULTILINGUAL_RECRUITMENT_SEO.title),
            description: MULTILINGUAL_RECRUITMENT_SEO.description,
            url: pageUrl,
            primaryImageOfPage: OG_IMAGES.multilingualRecruitment,
            aboutName: "Multilingual AI Recruitment in India",
            mainEntityName: "Huntlo Multilingual Recruitment",
            aboutSoftware: true,
          }),
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "Multilingual Recruitment", href: MULTILINGUAL_RECRUITMENT_PATH },
          ]),
          featureSoftwareApplicationJsonLd({
            name: "Huntlo Multilingual Recruitment",
            description: MULTILINGUAL_RECRUITMENT_SEO.description,
            url: pageUrl,
          }),

          faqPageJsonLd([...MULTILINGUAL_RECRUITMENT_FAQS]),
        ]}
      />
      <MultilingualRecruitmentPage />
    </>
  );
}
