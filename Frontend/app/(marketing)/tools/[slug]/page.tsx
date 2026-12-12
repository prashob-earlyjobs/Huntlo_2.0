import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { CostPerHireCalculator } from "@/components/landing/tools/CostPerHireCalculator";
import { RoiCalculator } from "@/components/landing/tools/RoiCalculator";
import { VoiceScreeningCostCalculator } from "@/components/landing/tools/VoiceScreeningCostCalculator";
import { ToolPage } from "@/components/landing/tools/ToolPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  schemaDisplayName,
  webApplicationJsonLd,
} from "@/lib/jsonLd";
import { plainText } from "@/lib/learnPages";
import {
  getToolPage,
  TOOL_PAGES,
  toolBreadcrumbs,
  toolMetadata,
  toolPath,
  type ToolSlug,
} from "@/lib/toolsPages";
import {
  TOOLS_COST_PER_HIRE_CALCULATOR_JSON_LD,
  TOOLS_RECRUITMENT_AUTOMATION_ROI_CALCULATOR_JSON_LD,
} from "@/lib/voiceAiAuditJsonLd";

const AUDIT_JSON_LD_BY_SLUG: Partial<Record<ToolSlug, Record<string, unknown>>> = {
  "cost-per-hire-calculator":
    TOOLS_COST_PER_HIRE_CALCULATOR_JSON_LD as unknown as Record<string, unknown>,
  "recruitment-automation-roi-calculator":
    TOOLS_RECRUITMENT_AUTOMATION_ROI_CALCULATOR_JSON_LD as unknown as Record<string, unknown>,
};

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

  const pagePath = toolPath(tool.slug);
  const schemaName = schemaDisplayName(tool.seo.title);
  const auditJsonLd = AUDIT_JSON_LD_BY_SLUG[tool.slug];
  const faqLd = faqPageJsonLd(
    tool.faqs.map((faq) => ({ question: faq.question, answer: plainText(faq.answer) })),
  );

  return (
    <>
      <JsonLd
        data={
          auditJsonLd
            ? [auditJsonLd, faqLd]
            : [
                webApplicationJsonLd({
                  name: schemaName,
                  url: pagePath,
                  description: tool.seo.description,
                }),
                breadcrumbJsonLd(toolBreadcrumbs(tool)),
                faqLd,
              ]
        }
      />
      <ToolPage tool={tool} calculator={CALCULATORS[tool.slug]()} />
    </>
  );
}