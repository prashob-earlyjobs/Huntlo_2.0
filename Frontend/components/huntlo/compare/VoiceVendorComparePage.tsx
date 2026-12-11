import type { Metadata } from "next";

import { CompareVsCompetitorPage } from "@/components/huntlo/compare/CompareVsCompetitorPage";
import { JsonLd } from "@/components/seo/JsonLd";
import type { CompareVsCompetitorContent } from "@/lib/compare/compareVsCompetitorTypes";
import { breadcrumbJsonLd, faqPageJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { absoluteOgImage, absoluteUrl } from "@/lib/siteMetadata";

export function voiceVendorCompareJsonLd(
  content: CompareVsCompetitorContent,
  ogImage: string,
) {
  const pageUrl = absoluteUrl(content.path);
  return [
    webPageJsonLd({
      name: schemaDisplayName(content.seo.title),
      description: content.seo.description,
      url: pageUrl,
      primaryImageOfPage: absoluteOgImage(ogImage),
      aboutName: content.aboutName,
    }),
    breadcrumbJsonLd(
      content.breadcrumbs.map((item) => ({
        name: item.name,
        href: item.href,
      })),
    ),
    faqPageJsonLd([...content.faqs]),
  ];
}

export function VoiceVendorCompareRoute({
  content,
  ogImage,
}: {
  content: CompareVsCompetitorContent;
  ogImage: string;
}) {
  return (
    <>
      <JsonLd data={voiceVendorCompareJsonLd(content, ogImage)} />
      <CompareVsCompetitorPage content={content} />
    </>
  );
}

export type { Metadata };
