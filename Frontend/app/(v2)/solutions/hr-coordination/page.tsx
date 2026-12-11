import type { Metadata } from "next";

import { PlatformModulePage } from "@/components/huntlo/platform/PlatformModulePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import {
  HR_COORDINATION,
  HR_COORDINATION_SEO,
  hrCoordinationMetadata,
} from "@/lib/solutions/hrCoordination";

export const metadata: Metadata = hrCoordinationMetadata();

export default function HrCoordinationPage() {
  const config = HR_COORDINATION;

  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: "https://www.huntlo.ai/solutions/hr-coordination#webpage",
            url: "https://www.huntlo.ai/solutions/hr-coordination",
            name: schemaDisplayName(HR_COORDINATION_SEO.title),
            description: HR_COORDINATION_SEO.description,
            serviceType: "AI HR Coordination with Voice Agents",
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "Solutions", item: "https://www.huntlo.ai/solutions/ai-hiring-agents" },
              {
                name: "HR Coordination",
                item: "https://www.huntlo.ai/solutions/hr-coordination",
              },
            ],
          }),
          faqPageJsonLd([...config.faqs]),
        ]}
      />
      <PlatformModulePage config={config} />
    </>
  );
}