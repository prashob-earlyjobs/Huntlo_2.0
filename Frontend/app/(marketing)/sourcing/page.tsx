import type { Metadata } from "next";

import { SourcingPageContent } from "@/components/marketing/sourcing/SourcingPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import { SOURCING_PATH, sourcingMetadata } from "@/lib/sourcing";

export const metadata: Metadata = sourcingMetadata();

export default function SourcingPage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(SOURCING_PATH)} />
      <SourcingPageContent />
    </>
  );
}
