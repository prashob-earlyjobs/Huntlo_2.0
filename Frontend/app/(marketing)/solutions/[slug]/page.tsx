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
  schemaDisplayName,
  voiceServiceGraphJsonLd,
  webPageJsonLd,
} from "@/lib/jsonLd";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";
import { SOLUTION_PAGE_SLUGS } from "@/lib/solutionPages";
import {
  SOLUTIONS_BPO_RECRUITMENT_JSON_LD,
  SOLUTIONS_CAMPUS_RECRUITMENT_JSON_LD,
  SOLUTIONS_EXECUTIVE_SEARCH_JSON_LD,
  SOLUTIONS_HEALTHCARE_RECRUITMENT_JSON_LD,
  SOLUTIONS_IT_STAFFING_JSON_LD,
  SOLUTIONS_MANUFACTURING_RECRUITMENT_JSON_LD,
  SOLUTIONS_RPO_JSON_LD,
} from "@/lib/voiceAiAuditJsonLd";

const AUDIT_JSON_LD_BY_SLUG: Record<string, Record<string, unknown>> = {
  rpo: SOLUTIONS_RPO_JSON_LD as unknown as Record<string, unknown>,
  "executive-search": SOLUTIONS_EXECUTIVE_SEARCH_JSON_LD as unknown as Record<string, unknown>,
  "it-staffing": SOLUTIONS_IT_STAFFING_JSON_LD as unknown as Record<string, unknown>,
  "healthcare-recruitment":
    SOLUTIONS_HEALTHCARE_RECRUITMENT_JSON_LD as unknown as Record<string, unknown>,
  "manufacturing-recruitment":
    SOLUTIONS_MANUFACTURING_RECRUITMENT_JSON_LD as unknown as Record<string, unknown>,
  "bpo-recruitment": SOLUTIONS_BPO_RECRUITMENT_JSON_LD as unknown as Record<string, unknown>,
  "campus-recruitment": SOLUTIONS_CAMPUS_RECRUITMENT_JSON_LD as unknown as Record<string, unknown>,
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** Original solution pages that have no new industry page with the same slug. */
const LEGACY_SLUGS = SOLUTION_PAGE_SLUGS.filter((slug) => !getSolutionPage(slug));

const VOICE_SERVICE_INDUSTRY_SLUGS = new Set([
  "rpo",
  "executive-search",
  "it-staffing",
  "healthcare-recruitment",
  "manufacturing-recruitment",
  "bpo-recruitment",
  "campus-recruitment",
  "global-capability-centers",
]);

const INDUSTRY_OG_BY_SLUG: Record<string, string> = {
  rpo: OG_IMAGES.solutionsRpo,
  "executive-search": OG_IMAGES.solutionsExecutiveSearch,
  "it-staffing": OG_IMAGES.solutionsItStaffing,
  "healthcare-recruitment": OG_IMAGES.solutionsHealthcareRecruitment,
  "manufacturing-recruitment": OG_IMAGES.solutionsManufacturingRecruitment,
  "bpo-recruitment": OG_IMAGES.solutionsBpoRecruitment,
  "campus-recruitment": OG_IMAGES.solutionsCampusRecruitment,
  "global-capability-centers": OG_IMAGES.globalCapabilityCenters,
};

const INDUSTRY_OG_ALT_BY_SLUG: Record<string, string> = {
  rpo: "AI Platform for RPO Providers — Huntlo",
  "executive-search": "AI Platform for Executive Search Firms — Huntlo",
  "it-staffing": "AI Platform for IT Staffing Agencies — Huntlo",
  "healthcare-recruitment": "AI Healthcare Recruitment Software — Huntlo",
  "manufacturing-recruitment": "AI Manufacturing Recruitment Software — Huntlo",
  "bpo-recruitment": "AI BPO Recruitment Software for Volume Hiring — Huntlo",
  "campus-recruitment": "AI Campus Recruitment Software — Huntlo",
  "global-capability-centers": "AI Hiring for Global Capability Centers — Huntlo",
};

const INDUSTRY_SERVICE_TYPE_BY_SLUG: Record<string, string> = {
  rpo: "RPO recruitment software",
  "executive-search": "executive search software",
  "it-staffing": "IT staffing software",
  "healthcare-recruitment": "healthcare recruitment software",
  "manufacturing-recruitment": "manufacturing recruitment software",
  "bpo-recruitment": "BPO recruitment software",
  "campus-recruitment": "campus recruitment software",
  "global-capability-centers": "GCC recruitment software",
};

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
  const industryOgImage = INDUSTRY_OG_BY_SLUG[slug] ?? OG_IMAGES.solutions;

  return buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    ogImage: industryOgImage,
    ogImageAlt: INDUSTRY_OG_ALT_BY_SLUG[slug] ?? page.seo.title,
    path: solutionPath(page.slug),
    canonical: page.seo.canonical,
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
    { name: "Solutions", href: "/solutions/ai-hiring-agents" },
    { name: page.breadcrumb, href: path },
  ];

  const schemaName = schemaDisplayName(page.seo.title);
  const serviceType = INDUSTRY_SERVICE_TYPE_BY_SLUG[slug];
  const auditJsonLd = AUDIT_JSON_LD_BY_SLUG[slug];
  const faqLd = faqPageJsonLd(page.faqs);

  const jsonLdData = auditJsonLd
    ? [auditJsonLd, faqLd]
    : VOICE_SERVICE_INDUSTRY_SLUGS.has(slug) && serviceType
      ? [
          voiceServiceGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: page.seo.description,
            serviceType,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "Solutions", item: absoluteUrl("/solutions/ai-hiring-agents") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqLd,
        ]
      : [
          webPageJsonLd({
            name: schemaName,
            description: page.seo.description,
            url: path,
            primaryImageOfPage: OG_IMAGES.solutions,
            aboutName: page.name,
            mainEntityName: `Huntlo ${page.name}`,
          }),
          breadcrumbJsonLd(breadcrumbTrail),
          faqLd,
        ];

  return (
    <>
      <JsonLd data={jsonLdData} />
      <SolutionDetailPage page={page} />
    </>
  );
}