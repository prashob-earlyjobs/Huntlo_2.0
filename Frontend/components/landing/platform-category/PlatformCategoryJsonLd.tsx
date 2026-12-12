import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/jsonLd";
import type { PlatformCategoryPageContent } from "@/lib/platformCategoryPages";
import {
  AUTONOMOUS_RECRUITING_JSON_LD,
  FUTURE_OF_HIRING_INFRASTRUCTURE_JSON_LD,
  HUMAN_AI_HIRING_JSON_LD,
} from "@/lib/voiceAiAuditJsonLd";

const AUDIT_JSON_LD_BY_SLUG: Record<string, Record<string, unknown>> = {
  "human-ai-hiring": HUMAN_AI_HIRING_JSON_LD as unknown as Record<string, unknown>,
  "autonomous-recruiting": AUTONOMOUS_RECRUITING_JSON_LD as unknown as Record<string, unknown>,
  "future-of-hiring-infrastructure":
    FUTURE_OF_HIRING_INFRASTRUCTURE_JSON_LD as unknown as Record<string, unknown>,
};

export function PlatformCategoryJsonLd({ page }: { page: PlatformCategoryPageContent }) {
  const primaryLd = AUDIT_JSON_LD_BY_SLUG[page.slug];

  if (!primaryLd) {
    return null;
  }

  return <JsonLd data={[primaryLd, faqPageJsonLd([...page.faqs])]} />;
}
