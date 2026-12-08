import type { Metadata } from "next";

import { IntegrationsPageContent } from "@/components/marketing/integrations/IntegrationsPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const INTEGRATIONS_PATH = "/integrations";

const title = "Integrations: ATS, WhatsApp, Calendars & Telephony | Huntlo";
const description =
  "Connect Huntlo's AI voice agents to your ATS, WhatsApp, Gmail, Calendly and phone numbers so calls, transcripts and outcomes sync where recruiters work.";
const schemaName = schemaDisplayName(title);

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  ogImage: OG_IMAGES.integrations,
  ogImageAlt: "Integrations: ATS, WhatsApp, Calendars & Telephony — Huntlo",
  path: INTEGRATIONS_PATH,
});

export default function IntegrationsPage() {
  const pageUrl = absoluteUrl(INTEGRATIONS_PATH);

  return (
    <>
      <JsonLd
        data={voiceProductGraphJsonLd({
          pageId: `${pageUrl}#webpage`,
          url: pageUrl,
          name: schemaName,
          description,
          breadcrumbs: [
            { name: "Home", item: absoluteUrl("/") },
            { name: schemaName, item: pageUrl },
          ],
        })}
      />
      <IntegrationsPageContent />
    </>
  );
}
