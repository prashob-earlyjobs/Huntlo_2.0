import type { Metadata } from "next";

import { IntegrationsPageContent } from "@/components/marketing/integrations/IntegrationsPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const INTEGRATIONS_PATH = "/integrations";

const title = "Integrations: ATS, WhatsApp, Calendars & Telephony | Huntlo";
const description =
  "Connect Huntlo's AI voice agents to your ATS, WhatsApp, Gmail, Calendly and phone numbers so calls, transcripts and outcomes sync where recruiters work.";
export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.integrations,
  ogImageAlt: "Integrations: ATS, WhatsApp, Calendars & Telephony — Huntlo",
  path: INTEGRATIONS_PATH,
});

export default function IntegrationsPage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(INTEGRATIONS_PATH)} />
      <IntegrationsPageContent />
    </>
  );
}
