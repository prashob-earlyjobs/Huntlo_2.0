import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  BPO_VOICE_SCREENING,
  BPO_VOICE_SCREENING_SEO,
  bpoVoiceScreeningMetadata,
  bpoVoiceScreeningPageUrl,
} from "@/lib/agents/bpoVoiceScreening";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = bpoVoiceScreeningMetadata();

export default function BpoVoiceScreeningPage() {
  const pageUrl = bpoVoiceScreeningPageUrl();
  const config = BPO_VOICE_SCREENING;

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(BPO_VOICE_SCREENING_SEO.title),
              description: BPO_VOICE_SCREENING_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsBpoVoiceScreening,
              aboutName: "BPO Voice Screening",
              mainEntityName: "Huntlo BPO Voice Screening",
            }),
            breadcrumbJsonLd(
              config.breadcrumbs.map((item) => ({
                name: item.name,
                href: item.href,
              }))
            ),
            faqPageJsonLd([...config.faqs]),
          ]}
      />
      <ScreeningWorkflowPage config={config} />
    </>
  );
}
