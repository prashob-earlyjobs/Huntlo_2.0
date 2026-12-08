import type { Metadata } from "next";

import { AiRecruiterProductivityPage } from "@/components/landing/ai-recruiter-productivity/AiRecruiterProductivityPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_RECRUITER_PRODUCTIVITY_FAQS,
  AI_RECRUITER_PRODUCTIVITY_PATH,
  AI_RECRUITER_PRODUCTIVITY_SEO,
  aiRecruiterProductivityMetadata,
} from "@/lib/aiRecruiterProductivity";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = aiRecruiterProductivityMetadata();

const schemaName = schemaDisplayName(AI_RECRUITER_PRODUCTIVITY_SEO.title);

export default function AiRecruiterProductivityRoutePage() {
  const pageUrl = absoluteUrl(AI_RECRUITER_PRODUCTIVITY_PATH);

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: AI_RECRUITER_PRODUCTIVITY_SEO.description,
            serviceType: "recruiter productivity software",
            areaServed: "United States",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "United States", item: absoluteUrl("/us") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...AI_RECRUITER_PRODUCTIVITY_FAQS]),
        ]}
      />
      <AiRecruiterProductivityPage />
    </>
  );
}