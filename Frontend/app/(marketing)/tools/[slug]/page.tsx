import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { CostPerHireCalculator } from "@/components/landing/tools/CostPerHireCalculator";
import { RoiCalculator } from "@/components/landing/tools/RoiCalculator";
import { VoiceScreeningCostCalculator } from "@/components/landing/tools/VoiceScreeningCostCalculator";
import { ToolPage } from "@/components/landing/tools/ToolPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import { plainText } from "@/lib/learnPages";
import { absoluteUrl } from "@/lib/siteMetadata";
import {
  getToolPage,
  TOOL_PAGES,
  TOOLS_PATH,
  toolMetadata,
  toolPath,
  type ToolSlug,
} from "@/lib/toolsPages";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const CALCULATORS: Record<ToolSlug, () => ReactNode> = {
  "cost-per-hire-calculator": () => <CostPerHireCalculator />,
  "recruitment-automation-roi-calculator": () => <RoiCalculator />,
  "voice-screening-cost-calculator": () => <VoiceScreeningCostCalculator />,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return TOOL_PAGES.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolPage(slug);
  if (!tool) {
    return { title: "Tool not found | Huntlo" };
  }
  return toolMetadata(tool);
}

export default async function ToolDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getToolPage(slug);
  if (!tool) {
    notFound();
  }

  const pageUrl = absoluteUrl(toolPath(tool.slug));
  const schemaName = schemaDisplayName(tool.seo.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: tool.seo.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "Tools", item: absoluteUrl(TOOLS_PATH) },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd(tool.faqs.map((faq) => ({ question: faq.question, answer: plainText(faq.answer) }))),
        ]}
      />
      <ToolPage tool={tool} calculator={CALCULATORS[tool.slug]()} />
    </>
  );
}