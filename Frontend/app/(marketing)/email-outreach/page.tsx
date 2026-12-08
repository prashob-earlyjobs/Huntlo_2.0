import type { Metadata } from "next";

import { EmailOutreachPage } from "@/components/landing/email-outreach/EmailOutreachPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  EMAIL_OUTREACH_FAQS,
  EMAIL_OUTREACH_PATH,
  EMAIL_OUTREACH_SEO,
  emailOutreachMetadata,
} from "@/lib/emailOutreach";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = emailOutreachMetadata();

export default function EmailOutreachRoutePage() {
  const pageUrl = absoluteUrl(EMAIL_OUTREACH_PATH);
  const schemaName = schemaDisplayName(EMAIL_OUTREACH_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: EMAIL_OUTREACH_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...EMAIL_OUTREACH_FAQS]),
        ]}
      />
      <EmailOutreachPage />
    </>
  );
}