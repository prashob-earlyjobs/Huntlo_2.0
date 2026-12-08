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
  };
  const ogImage = ogImageBySlug[slug] ?? OG_IMAGES.solutions;

  const ogImageAltBySlug: Record<string, string> = {
    "staffing-agencies": "Voice AI Hiring for Staffing Agencies — Huntlo",
    "enterprise-hiring": "Enterprise Voice AI for High-Volume Hiring — Huntlo",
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
    { label: "Solutions", href: "/solutions" },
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
      serviceName: "Agentic AI Hiring Infrastructure for Recruitment Firms",
      serviceDescription:
        "Huntlo AI helps recruitment firms automate sourcing, outreach, AI voice interviews, AI video interviews, recruiter collaboration and placement workflows across contingency and permanent desks while keeping recruiters in control.",
      webPageDescription:
        "Huntlo AI provides Agentic AI Hiring Infrastructure for recruitment firms by automating sourcing, outreach, AI interviews and placement workflows.",
    },
    "staffing-agencies": {
      serviceName: "Voice AI Hiring for Staffing Agencies",
      serviceDescription:
        "AI voice agents screen and follow up with candidates for every client requirement, beside your ATS, so agencies fill more roles per recruiter.",
      webPageDescription:
        "AI voice agents screen and follow up with candidates for every client requirement, beside your ATS, so agencies fill more roles per recruiter.",
    },
    startups: {
      serviceName: "Agentic AI Hiring Infrastructure for Startups",
      serviceDescription:
        "Huntlo AI helps startups automate sourcing, outreach, AI voice interviews, AI video interviews, hiring manager collaboration and recruiting workflows so lean teams can hire fast without a dedicated recruiting function.",
      webPageDescription:
        "Huntlo AI provides Agentic AI Hiring Infrastructure for startups by automating sourcing, outreach, AI interviews and founder-led hiring workflows.",
    },
  };

  const schema = solutionSchemas[slug];
  if ((slug === "staffing-agencies" || slug === "enterprise-hiring") && schema) {
    jsonLdBlocks.length = 0;
    const schemaName =
      slug === "staffing-agencies"
        ? "Voice AI Hiring for Staffing Agencies"
        : "Enterprise Voice AI for High-Volume Hiring";
    jsonLdBlocks.push(
      voiceServiceGraphJsonLd({
        pageId: `${pageUrl}#webpage`,
        url: pageUrl,
        name: schemaName,
        description: page.metaDescription,
        serviceType:
          slug === "staffing-agencies"
            ? "staffing agency software"
            : "enterprise hiring software",
        breadcrumbs: [
          { name: "Home", item: "https://www.huntlo.ai/" },
          { name: "Solutions", item: "https://www.huntlo.ai/solutions" },
          {
            name: schemaName,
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
