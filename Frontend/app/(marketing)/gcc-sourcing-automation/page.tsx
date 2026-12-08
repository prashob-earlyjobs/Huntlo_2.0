import type { Metadata } from "next";

import { GccSourcingAutomationPage } from "@/components/landing/gcc-sourcing-automation/GccSourcingAutomationPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  GCC_SOURCING_AUTOMATION_FAQS,
  GCC_SOURCING_AUTOMATION_PATH,
  GCC_SOURCING_AUTOMATION_SEO,
  gccSourcingAutomationMetadata,
} from "@/lib/gccSourcingAutomation";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = gccSourcingAutomationMetadata();

export default function GccSourcingAutomationRoutePage() {
  const pageUrl = absoluteUrl(GCC_SOURCING_AUTOMATION_PATH);
  const schemaName = schemaDisplayName(GCC_SOURCING_AUTOMATION_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: GCC_SOURCING_AUTOMATION_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...GCC_SOURCING_AUTOMATION_FAQS]),
        ]}
      />
      <GccSourcingAutomationPage />
    </>
  );
}