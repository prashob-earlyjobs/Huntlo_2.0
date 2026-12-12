import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SolutionPageContent } from "@/components/landing/SolutionPageContent";
import { SolutionPageLayout } from "@/components/landing/SolutionPageLayout";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  serviceJsonLd,
  voiceServiceGraphJsonLd,
  webPageJsonLd,
} from "@/lib/jsonLd";
import { getSolutionPage } from "@/lib/solutionPages";
import {
  SOLUTIONS_RECRUITMENT_FIRMS_JSON_LD,
  SOLUTIONS_STARTUPS_JSON_LD,
  STAFFING_AGENCIES_JSON_LD,
} from "@/lib/voiceAiAuditJsonLd";
import {
  absoluteOgImage,
  absoluteUrl,
  buildPageMetadata,
  OG_IMAGES,
} from "@/lib/siteMetadata";

/** Metadata for the original solution pages (e.g. /solutions/staffing-agencies). */
export function legacySolutionMetadata(slug: string): Metadata {
  const page = getSolutionPage(slug);
  if (!page) {
    return { title: "Solution not found | Huntlo" };
  }
  const ogImageBySlug: Record<string, string> = {
    "staffing-agencies": OG_IMAGES.staffingAgencies,
    "enterprise-hiring": OG_IMAGES.enterpriseHiring,
    "recruitment-firms": OG_IMAGES.solutionsRecruitmentFirms,
    startups: OG_IMAGES.solutionsStartups,
  };
  const ogImage = ogImageBySlug[slug] ?? OG_IMAGES.solutions;

  const ogImageAltBySlug: Record<string, string> = {
    "staffing-agencies":
      "Voice AI Hiring for Staffing Agencies visual with page headline and voice waveform — Huntlo",
    "enterprise-hiring": "Enterprise Voice AI for High-Volume Hiring — Huntlo",
    "recruitment-firms": "AI Hiring Infrastructure for Recruitment Firms — Huntlo",
    startups: "AI Hiring for Startups Without a Recruiting Team — Huntlo",
  };

  return buildPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    ogDescription: page.ogDescription,
    twitterDescription: page.twitterDescription,
    siteName: page.ogSiteName,
    ogImage,
    ogImageAlt: ogImageAltBySlug[slug] ?? page.metaTitle,
    path: page.href,
  });
}

/** The original solution page layout, unchanged from prod. */
export function LegacySolutionPage({ slug }: { slug: string }) {
  const page = getSolutionPage(slug);
  if (!page) notFound();

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/solutions/ai-hiring-agents" },
    { label: page.breadcrumbLabel ?? page.title.replace(/^For /, "") },
  ];

  const pageUrl = absoluteUrl(page.href);
  const jsonLdBlocks: Record<string, unknown>[] = [
    breadcrumbJsonLd(
      breadcrumbItems.map((item) => ({
        name: item.label,
        href: item.href,
      }))
    ),
  ];

  const category = "Agentic AI Hiring Infrastructure";
  const solutionSchemas: Record<
    string,
    {
      serviceName: string;
      webPageName?: string;
      serviceDescription: string;
      webPageDescription: string;
    }
  > = {
    "enterprise-hiring": {
      serviceName: "Enterprise Voice AI for High-Volume Hiring",
      serviceDescription:
        "Enterprise-grade AI voice agents for high-volume hiring: multilingual screening, scheduling and onboarding calls with security, audit trails and ATS sync.",
      webPageDescription:
        "Enterprise-grade AI voice agents for high-volume hiring: multilingual screening, scheduling and onboarding calls with security, audit trails and ATS sync.",
    },
    "recruitment-firms": {
      serviceName: "AI Hiring Infrastructure for Recruitment Firms",
      serviceDescription:
        "Automate sourcing, AI voice screening and follow-ups for recruitment firms, so consultants spend time on clients and closes.",
      webPageDescription:
        "Automate sourcing, AI voice screening and follow-ups for recruitment firms, so consultants spend time on clients and closes.",
    },
    "staffing-agencies": {
      serviceName: "Voice AI Hiring for Staffing Agencies",
      serviceDescription:
        "AI voice agents screen and follow up with candidates for every client requirement, beside your ATS, so agencies fill more roles per recruiter.",
      webPageDescription:
        "AI voice agents screen and follow up with candidates for every client requirement, beside your ATS, so agencies fill more roles per recruiter.",
    },
    startups: {
      serviceName: "AI Hiring for Startups Without a Recruiting Team",
      serviceDescription:
        "Hire fast without a recruiting team: Huntlo sources, screens by AI voice call and schedules interviews so founders only meet the best candidates.",
      webPageDescription:
        "Hire fast without a recruiting team: Huntlo sources, screens by AI voice call and schedules interviews so founders only meet the best candidates.",
    },
  };

  const voiceGraphBySlug: Record<
    string,
    { name: string; serviceType: string }
  > = {
    "staffing-agencies": {
      name: "Voice AI Hiring for Staffing Agencies",
      serviceType: "staffing agency software",
    },
    "enterprise-hiring": {
      name: "Enterprise Voice AI for High-Volume Hiring",
      serviceType: "enterprise hiring software",
    },
    "recruitment-firms": {
      name: "AI Hiring Infrastructure for Recruitment Firms",
      serviceType: "recruitment firm software",
    },
    startups: {
      name: "AI Hiring for Startups Without a Recruiting Team",
      serviceType: "startup hiring",
    },
  };

  const schema = solutionSchemas[slug];
  const voiceGraph = voiceGraphBySlug[slug];
  const auditJsonLdBySlug: Record<string, Record<string, unknown>> = {
    "staffing-agencies": STAFFING_AGENCIES_JSON_LD as unknown as Record<string, unknown>,
    "recruitment-firms": SOLUTIONS_RECRUITMENT_FIRMS_JSON_LD as unknown as Record<string, unknown>,
    startups: SOLUTIONS_STARTUPS_JSON_LD as unknown as Record<string, unknown>,
  };
  const auditJsonLd = auditJsonLdBySlug[slug];
  if (auditJsonLd) {
    jsonLdBlocks.length = 0;
    jsonLdBlocks.push(auditJsonLd);
  } else if (voiceGraph) {
    jsonLdBlocks.length = 0;
    jsonLdBlocks.push(
      voiceServiceGraphJsonLd({
        pageId: `${pageUrl}#webpage`,
        url: pageUrl,
        name: voiceGraph.name,
        description: page.metaDescription,
        serviceType: voiceGraph.serviceType,
        breadcrumbs: [
          { name: "Home", item: "https://www.huntlo.ai/" },
          { name: "Solutions", item: "https://www.huntlo.ai/solutions/ai-hiring-agents" },
          {
            name: voiceGraph.name,
            item: pageUrl,
          },
        ],
      }),
    );
  } else if (schema) {
    jsonLdBlocks.push(
      serviceJsonLd({
        name: schema.serviceName,
        serviceType: category,
        description: schema.serviceDescription,
        url: pageUrl,
        mainEntityName: category,
      }),
      webPageJsonLd({
        name: schema.webPageName ?? schema.serviceName,
        url: pageUrl,
        description: schema.webPageDescription,
        primaryImageOfPage: absoluteOgImage(OG_IMAGES.solutions),
        aboutName: category,
        mainEntityName: category,
      })
    );
  }

  if (page.faq?.length) {
    jsonLdBlocks.push(faqPageJsonLd(page.faq));
  }

  return (
    <>
      <JsonLd data={jsonLdBlocks} />
      <SolutionPageLayout page={page} breadcrumbItems={breadcrumbItems}>
        <SolutionPageContent page={page} />
      </SolutionPageLayout>
    </>
  );
}
