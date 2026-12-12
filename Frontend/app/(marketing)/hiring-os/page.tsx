import type { Metadata } from "next";

import { HiringOsPage } from "@/components/landing/hiring-os/HiringOsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import { HIRING_OS_PATH, hiringOsMetadata } from "@/lib/hiringOs";

export const metadata: Metadata = hiringOsMetadata();

export default function HiringOsRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(HIRING_OS_PATH)} />
      <HiringOsPage />
    </>
  );
}
