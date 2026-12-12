import type { Metadata } from "next";

import { GccHiringPlatformPage } from "@/components/landing/gcc-hiring-platform/GccHiringPlatformPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  GCC_HIRING_PLATFORM_FAQS,
  gccHiringPlatformMetadata,
} from "@/lib/gccHiringPlatform";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { GCC_HIRING_PLATFORM_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

export const metadata: Metadata = gccHiringPlatformMetadata();

export default function GccHiringPlatformRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          GCC_HIRING_PLATFORM_JSON_LD as unknown as Record<string, unknown>,
          faqPageJsonLd([...GCC_HIRING_PLATFORM_FAQS]),
        ]}
      />
      <GccHiringPlatformPage />
    </>
  );
}
