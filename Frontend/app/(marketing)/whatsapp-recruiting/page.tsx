import type { Metadata } from "next";

import { WhatsappRecruitingPage } from "@/components/landing/whatsapp-recruiting/WhatsappRecruitingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  WHATSAPP_RECRUITING_PATH,
  whatsappRecruitingMetadata,
} from "@/lib/whatsappRecruiting";

export const metadata: Metadata = whatsappRecruitingMetadata();

export default function WhatsappRecruitingRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(WHATSAPP_RECRUITING_PATH)} />
      <WhatsappRecruitingPage />
    </>
  );
}
