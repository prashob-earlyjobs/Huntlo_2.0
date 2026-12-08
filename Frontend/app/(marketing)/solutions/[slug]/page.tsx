import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  LegacySolutionPage,
  legacySolutionMetadata,
} from "@/components/landing/solutions/LegacySolutionPage";
import { SolutionDetailPage } from "@/components/landing/solutions/SolutionDetailPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getSolutionPage,
  SOLUTION_PAGES,
  solutionPath,
} from "@/lib/industrySolutionPages";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  voiceServiceGraphJsonLd,
  webPageJsonLd,
} from "@/lib/jsonLd";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";
import { SOLUTION_PAGE_SLUGS } from "@/lib/solutionPages";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** Original solution pages that have no new industry page with the same slug. */
const LEGACY_SLUGS = SOLUTION_PAGE_SLUGS.filter((slug) => !getSolutionPage(slug));

export function generateStaticParams() {
  return [
    ...SOLUTION_PAGES.map((page) => ({ slug: page.slug })),
    ...LEGACY_SLUGS.map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSolutionPage(slug);
  if (!page) {
    return legacySolutionMetadata(slug);
  }
  const industryOgImage =
    slug === "global-capability-centers"
      ? OG_IMAGES.globalCapabilityCenters
      : OG_IMAGES.solutions;

  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    ogImage: industryOgImage,
    ogImageAlt:
      slug === "global-capability-centers"
        ? "AI Hiring for Global Capability Centers — Huntlo"
        : page.seo.title,
    path: solutionPath(page.slug),
  });
}

export default async function SolutionPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getSolutionPage(slug);
  if (!page) {
    if (LEGACY_SLUGS.includes(slug)) return <LegacySolutionPage slug={slug} />;
    notFound();
  }

  const path = solutionPath(page.slug);
  const pageUrl = absoluteUrl(path);

  const breadcrumbTrail = [
    { name: "Home", href: "/" },
    { name: "Solutions", href: "/solutions" },
    { name: page.breadcrumb, href: path },
  ];

  const schemaName =
    slug === "global-capability-centers"
      ? "AI Hiring for Global Capability Centers"
      : page.seo.title;

  const jsonLdData =
    slug === "global-capability-centers"
      ? [
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: page.seo.description,
            serviceType: "GCC recruitment software",
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "Solutions", item: absoluteUrl("/solutions") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd(page.faqs),
        ]
      : [
          webPageJsonLd({
            name: page.seo.title,
            description: page.seo.description,
            url: path,
            primaryImageOfPage: OG_IMAGES.solutions,
            aboutName: page.name,
            mainEntityName: `Huntlo ${page.name}`,
          }),
          breadcrumbJsonLd(breadcrumbTrail),
          faqPageJsonLd(page.faqs),
        ];

  return (
    <>
      <JsonLd data={jsonLdData} />
      <SolutionDetailPage page={page} />
    </>
  );
}
