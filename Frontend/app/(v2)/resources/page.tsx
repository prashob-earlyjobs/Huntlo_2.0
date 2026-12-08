import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { collectionPageGraphJsonLd, faqPageJsonLd, schemaDisplayName } from "@/lib/jsonLd";
import {
  RESOURCES_HUB,
  RESOURCES_HUB_SEO,
  resourcesHubMetadata,
  resourcesHubPageUrl,
} from "@/lib/resources/resourcesHub";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = resourcesHubMetadata();

const RESOURCES_HUB_ITEMS = [
  { name: "Blog", href: "/blog" },
  { name: "FAQs", href: "/faqs" },
  { name: "Comparisons", href: "/compare" },
  { name: "Learn", href: "/learn" },
  { name: "AI Voice Recruiter", href: "/ai-voice-recruiter" },
  { name: "Staffing agency workflows", href: "/ai-recruiting-staffing-agencies" },
  { name: "Onboarding agents overview", href: "/solutions/ai-onboarding-agents" },
] as const;

export default function ResourcesHubPage() {
  const pageUrl = resourcesHubPageUrl();
  const config = RESOURCES_HUB;

  return (
    <>
      <JsonLd
        data={[
          collectionPageGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(RESOURCES_HUB_SEO.title),
            description: RESOURCES_HUB_SEO.description,
            items: RESOURCES_HUB_ITEMS.map((item) => ({
              name: item.name,
              url: absoluteUrl(item.href),
            })),
            breadcrumbs: config.breadcrumbs.map((item) => ({
              name: item.name,
              item: absoluteUrl(item.href),
            })),
          }),
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}