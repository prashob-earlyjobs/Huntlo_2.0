import type { Metadata } from "next";

import { WhatsappRecruitingPage } from "@/components/landing/whatsapp-recruiting/WhatsappRecruitingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  WHATSAPP_RECRUITING_FAQS,
  WHATSAPP_RECRUITING_PATH,
  WHATSAPP_RECRUITING_SEO,
  whatsappRecruitingMetadata,
} from "@/lib/whatsappRecruiting";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = whatsappRecruitingMetadata();

export default function WhatsappRecruitingRoutePage() {
  const pageUrl = absoluteUrl(WHATSAPP_RECRUITING_PATH);
  const schemaName = schemaDisplayName(WHATSAPP_RECRUITING_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: WHATSAPP_RECRUITING_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...WHATSAPP_RECRUITING_FAQS]),
        ]}
      />
      <WhatsappRecruitingPage />
    </>
  );
}
