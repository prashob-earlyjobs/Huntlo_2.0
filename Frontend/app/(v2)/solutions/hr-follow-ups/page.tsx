import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import {
  HR_FOLLOW_UPS,
  HR_FOLLOW_UPS_SEO,
  hrFollowUpsMetadata,
  hrFollowUpsPageUrl,
} from "@/lib/solutions/hrFollowUps";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = hrFollowUpsMetadata();

export default function HrFollowUpsPage() {
  const pageUrl = hrFollowUpsPageUrl();
  const config = HR_FOLLOW_UPS;

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaDisplayName(HR_FOLLOW_UPS_SEO.title),
            description: HR_FOLLOW_UPS_SEO.description,
            serviceType: "HR follow-up automation",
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