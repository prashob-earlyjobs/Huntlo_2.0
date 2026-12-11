import { SITE_URL } from "@/lib/siteMetadata";

export type FaqSchemaItem = {
  question: string;
  answer: string;
};

export type BreadcrumbSchemaItem = {
  name: string;
  href?: string;
};

/** Home Organization + WebSite + SoftwareApplication graph (www canonical). */
export function homeOrganizationSoftwareGraphJsonLd() {
  const homeUrl = "https://www.huntlo.ai/";
  const description =
    "Huntlo's AI voice agents call, screen, schedule and follow up with candidates and employees in Hindi, English and regional languages, with recruiters in charge.";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.huntlo.ai/#organization",
        name: "Huntlo",
        url: homeUrl,
        logo: "https://www.huntlo.ai/huntlologo.png",
        description,
        parentOrganization: {
          "@type": "Organization",
          name: "Victa EarlyJobs Technologies Pvt Ltd",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressCountry: "IN",
        },
        sameAs: [
          "https://www.linkedin.com/company/huntlo-ai",
          "https://www.instagram.com/huntlo.ai/",
          "https://www.youtube.com/@Huntlo-ai",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.huntlo.ai/#website",
        url: homeUrl,
        name: "Huntlo",
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
      },
      {
        "@type": "SoftwareApplication",
        name: "Huntlo",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Voice AI for hiring and HR",
        operatingSystem: "Web",
        description,
        url: homeUrl,
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: "7-day free trial",
          url: "https://www.huntlo.ai/pricing",
        },
      },
    ],
  };
}

/** Strip trailing `| Huntlo` brand suffix for schema.org name fields. */
export function schemaDisplayName(title: string) {
  return title.replace(/\s*\|\s*Huntlo(?:\s*AI)?$/i, "").trim();
}

export type AggregateRatingInput = {
  ratingValue: number | string;
  reviewCount: number | string;
  bestRating?: number | string;
  worstRating?: number | string;
};

export type VoiceProductGraphInput = {
  pageId: string;
  url: string;
  name: string;
  description: string;
  breadcrumbs: { name: string; item: string }[];
  /**
   * Optional AggregateRating for SoftwareApplication rich results.
   * Only pass real, publicly verifiable ratings — never fabricate.
   */
  aggregateRating?: AggregateRatingInput;
};

/** WebPage + SoftwareApplication + BreadcrumbList graph for voice commercial pages. */
export function voiceProductGraphJsonLd({
  pageId,
  url,
  name,
  description,
  breadcrumbs,
  aggregateRating,
}: VoiceProductGraphInput) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url,
        name,
        description,
        isPartOf: { "@id": "https://www.huntlo.ai/#website" },
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
      },
      {
        "@type": "SoftwareApplication",
        name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description,
        url,
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: "7-day free trial",
          url: "https://www.huntlo.ai/pricing",
        },
        ...(aggregateRating
          ? {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: aggregateRating.ratingValue,
                reviewCount: aggregateRating.reviewCount,
                bestRating: aggregateRating.bestRating ?? 5,
                worstRating: aggregateRating.worstRating ?? 1,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
    ],
  };
}

export type CollectionPageGraphInput = {
  pageId: string;
  url: string;
  name: string;
  description: string;
  items: { name: string; url: string }[];
  breadcrumbs: { name: string; item: string }[];
};

/** CollectionPage + ItemList + BreadcrumbList graph for hub pages (e.g. /capabilities). */
export function collectionPageGraphJsonLd({
  pageId,
  url,
  name,
  description,
  items,
  breadcrumbs,
}: CollectionPageGraphInput) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": pageId,
        url,
        name,
        description,
        isPartOf: { "@id": "https://www.huntlo.ai/#website" },
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
      },
      {
        "@type": "ItemList",
        name,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          url: item.url,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
    ],
  };
}

export type VoiceServiceGraphInput = Omit<VoiceProductGraphInput, "aggregateRating"> & {
  serviceType?: string;
  /** Country name (e.g. "India") — emitted as schema.org Country. */
  areaServed?: string;
  /** BCP-47 language codes, e.g. ["en", "hi"]. */
  availableLanguage?: string[];
};

/** WebPage + Service + BreadcrumbList graph for voice solution/service pages. */
export function voiceServiceGraphJsonLd({
  pageId,
  url,
  name,
  description,
  breadcrumbs,
  serviceType = "staffing agency software",
  areaServed,
  availableLanguage,
}: VoiceServiceGraphInput) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url,
        name,
        description,
        isPartOf: { "@id": "https://www.huntlo.ai/#website" },
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
      },
      {
        "@type": "Service",
        name,
        serviceType,
        description,
        url,
        provider: { "@id": "https://www.huntlo.ai/#organization" },
        ...(areaServed
          ? { areaServed: { "@type": "Country", name: areaServed } }
          : {}),
        ...(availableLanguage?.length ? { availableLanguage } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
    ],
  };
}

export type WebPageGraphInput = {
  pageId: string;
  url: string;
  name: string;
  description: string;
  breadcrumbs: { name: string; item: string }[];
};

/** WebPage + BreadcrumbList graph for utility pages (demo, signup, login). */
export function webPageGraphJsonLd({
  pageId,
  url,
  name,
  description,
  breadcrumbs,
}: WebPageGraphInput) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url,
        name,
        description,
        isPartOf: { "@id": "https://www.huntlo.ai/#website" },
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
    ],
  };
}

export type ArticleGraphInput = {
  articleId: string;
  url: string;
  headline: string;
  description: string;
  /** Named Person author for rich results; defaults to Organization "Huntlo". */
  authorName?: string;
  /** ISO-8601 date (YYYY-MM-DD). */
  datePublished?: string;
  definedTerm?: { name: string; description: string };
  breadcrumbs: { name: string; item: string }[];
};

/** Article (+ optional DefinedTerm) + BreadcrumbList graph for learn guides. */
export function articleGraphJsonLd({
  articleId,
  url,
  headline,
  description,
  authorName,
  datePublished,
  definedTerm,
  breadcrumbs,
}: ArticleGraphInput) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": articleId,
        headline,
        description,
        url,
        author: authorName
          ? { "@type": "Person", name: authorName }
          : { "@type": "Organization", name: "Huntlo" },
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
        mainEntityOfPage: url,
        ...(datePublished ? { datePublished } : {}),
      },
      ...(definedTerm
        ? [
            {
              "@type": "DefinedTerm" as const,
              name: definedTerm.name,
              description: definedTerm.description,
              url,
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
    ],
  };
}

export type PricingPlansGraphInput = {
  pageId: string;
  url: string;
  name: string;
  description: string;
  breadcrumbs: { name: string; item: string }[];
};

/** WebPage + SoftwareApplication offers + BreadcrumbList graph for pricing. */
export function pricingPlansGraphJsonLd({
  pageId,
  url,
  name,
  description,
  breadcrumbs,
}: PricingPlansGraphInput) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url,
        name,
        description,
        isPartOf: { "@id": "https://www.huntlo.ai/#website" },
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
      },
      {
        "@type": "SoftwareApplication",
        name: "Huntlo",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description,
        url,
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
        offers: [
          {
            "@type": "Offer",
            name: "Free trial",
            price: "0",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "Growth",
            price: "99",
            priceCurrency: "USD",
            description: "Billed monthly",
          },
          {
            "@type": "Offer",
            name: "Enterprise",
            description: "Custom pricing",
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
    ],
  };
}

export type VoiceOfferGraphInput = VoiceProductGraphInput;

/** WebPage + Offer + BreadcrumbList graph for pricing. */
export function voiceOfferGraphJsonLd({
  pageId,
  url,
  name,
  description,
  breadcrumbs,
}: VoiceOfferGraphInput) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url,
        name,
        description,
        isPartOf: { "@id": "https://www.huntlo.ai/#website" },
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
      },
      {
        "@type": "Offer",
        name,
        description,
        url,
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        seller: { "@id": "https://www.huntlo.ai/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
    ],
  };
}

export type AboutPageGraphInput = {
  pageId: string;
  url: string;
  name: string;
  description: string;
  breadcrumbs: { name: string; item: string }[];
};

/** AboutPage + Organization + BreadcrumbList graph. */
export function aboutPageGraphJsonLd({
  pageId,
  url,
  name,
  description,
  breadcrumbs,
}: AboutPageGraphInput) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": pageId,
        url,
        name,
        description,
        isPartOf: { "@id": "https://www.huntlo.ai/#website" },
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
        about: { "@id": "https://www.huntlo.ai/#organization" },
      },
      {
        "@type": "Organization",
        "@id": "https://www.huntlo.ai/#organization",
        name: "Huntlo",
        url: "https://www.huntlo.ai/",
        logo: "https://www.huntlo.ai/huntlologo.png",
        description,
        legalName: "Victa EarlyJobs Technologies Private Limited",
        parentOrganization: {
          "@type": "Organization",
          name: "Victa EarlyJobs Technologies Pvt Ltd",
        },
        founder: [
          {
            "@type": "Person",
            name: "Saurav Kumar",
            sameAs: "https://www.linkedin.com/in/mesauravkumar",
          },
          {
            "@type": "Person",
            name: "Ravi Prakash Kumar",
            sameAs: "https://www.linkedin.com/in/raviprakashkumar",
          },
          {
            "@type": "Person",
            name: "Surbhi Rani",
            sameAs: "https://www.linkedin.com/in/thesurbhirani",
          },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "53, HustleHub, 5th Cross, 4th Block, Koramangala",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          postalCode: "560034",
          addressCountry: "IN",
        },
        sameAs: [
          "https://www.linkedin.com/company/huntlo-ai",
          "https://www.instagram.com/huntlo.ai/",
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
    ],
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Huntlo",
    url: SITE_URL,
    logo: `${SITE_URL}/huntlologo.png`,
    description:
      "Huntlo is agentic AI recruiting infrastructure that autonomously sources candidates, runs multi-channel outreach, conducts AI voice screening, and schedules interviews for modern hiring teams.",
    sameAs: ["https://www.linkedin.com/company/huntlo-ai"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: "https://calendly.com/huntlo-info/15min",
    },
  };
}

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Huntlo",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Recruiting Infrastructure",
    operatingSystem: "Web",
    description:
      "Agentic AI recruiting infrastructure for autonomous candidate sourcing, outreach, screening, and interview scheduling.",
    url: SITE_URL,
    offers: [
      {
        "@type": "Offer",
        name: "Trial",
        price: "0",
        priceCurrency: "USD",
        description:
          "7-day free trial — 3 active roles, 30 candidate searches, AI sourcing workflows",
      },
      {
        "@type": "Offer",
        name: "Starter",
        price: "99",
        priceCurrency: "USD",
        billingIncrement: "Monthly",
      },
    ],
  };
}

const HUNTLO_ORG = {
  "@type": "Organization" as const,
  name: "Huntlo AI",
  url: "https://huntlo.ai",
};

export type FeatureSoftwareApplicationJsonLdInput = {
  name: string;
  description: string;
  url: string;
  featureList?: string[];
};

/** Per-feature SoftwareApplication markup for product/landing pages. */
export function featureSoftwareApplicationJsonLd({
  name,
  description,
  url,
  featureList,
}: FeatureSoftwareApplicationJsonLdInput) {
  const pageUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    operatingSystem: "Web",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Recruitment Software",
    description,
    url: pageUrl,
    author: HUNTLO_ORG,
    publisher: HUNTLO_ORG,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      description: "Custom pricing — free trial available",
      url: pageUrl,
    },
    ...(featureList?.length ? { featureList } : {}),
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Huntlo",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/faqs?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function faqPageJsonLd(items: FaqSchemaItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    publisher: { "@id": "https://www.huntlo.ai/#organization" },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export type ContactPageJsonLdInput = {
  name: string;
  description: string;
  url: string;
  aboutName?: string;
};

export function contactPageJsonLd({
  name,
  description,
  url,
  aboutName,
}: ContactPageJsonLdInput) {
  const pageUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name,
    description,
    url: pageUrl,
    ...(aboutName
      ? {
          about: {
            "@type": "Service",
            name: aboutName,
          },
        }
      : {}),
    publisher: HUNTLO_ORG,
  };
}

export type ServiceJsonLdInput = {
  name: string;
  serviceType: string;
  description: string;
  url: string;
  mainEntityName?: string;
};

export function serviceJsonLd({
  name,
  serviceType,
  description,
  url,
  mainEntityName,
}: ServiceJsonLdInput) {
  const pageUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    provider: HUNTLO_ORG,
    areaServed: "Worldwide",
    url: pageUrl,
    publisher: HUNTLO_ORG,
    mainEntity: {
      "@type": "Service",
      name: mainEntityName ?? serviceType,
    },
  };
}

export type WebPageJsonLdInput = {
  name: string;
  url: string;
  description: string;
  primaryImageOfPage?: string;
  aboutName?: string;
  mainEntityName?: string;
  /** Mark the page as describing a feature of the Huntlo SoftwareApplication. */
  aboutSoftware?: boolean;
  dateModified?: string;
};

const HUNTLO_SOFTWARE = {
  "@type": "SoftwareApplication" as const,
  name: "Huntlo",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: SITE_URL,
};

export function webPageJsonLd({
  name,
  url,
  description,
  primaryImageOfPage,
  aboutName,
  mainEntityName,
  aboutSoftware = false,
  dateModified,
}: WebPageJsonLdInput) {
  const pageUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  if (aboutSoftware) {
    return {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name,
      url: pageUrl,
      description,
      ...(primaryImageOfPage
        ? {
            primaryImageOfPage: primaryImageOfPage.startsWith("http")
              ? primaryImageOfPage
              : absoluteOgImageFromPath(primaryImageOfPage),
          }
        : {}),
      about: [...(aboutName ? [{ "@type": "Thing", name: aboutName }] : []), HUNTLO_SOFTWARE],
      publisher: HUNTLO_ORG,
      ...(dateModified ? { dateModified } : {}),
    };
  }
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url: pageUrl,
    description,
    ...(primaryImageOfPage
      ? {
          primaryImageOfPage: primaryImageOfPage.startsWith("http")
            ? primaryImageOfPage
            : absoluteOgImageFromPath(primaryImageOfPage),
        }
      : {}),
    ...(aboutName
      ? {
          about: {
            "@type": "Thing",
            name: aboutName,
          },
        }
      : {}),
    publisher: HUNTLO_ORG,
    ...(mainEntityName
      ? {
          mainEntity: {
            "@type": "Service",
            name: mainEntityName,
          },
        }
      : {}),
    ...(dateModified ? { dateModified } : {}),
  };
}

export type WebApplicationJsonLdInput = {
  name: string;
  url: string;
  description: string;
};

/** A free in-browser tool; named after the tool itself, never the Huntlo platform. */
export function webApplicationJsonLd({ name, url, description }: WebApplicationJsonLdInput) {
  const pageUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    url: pageUrl,
    description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: HUNTLO_ORG,
  };
}

export type CollectionPageJsonLdInput = {
  name: string;
  description: string;
  url: string;
  items: { name: string; href: string }[];
};

export function collectionPageJsonLd({
  name,
  description,
  url,
  items,
}: CollectionPageJsonLdInput) {
  const pageUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: pageUrl,
    publisher: HUNTLO_ORG,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: item.href.startsWith("http") ? item.href : `${SITE_URL}${item.href}`,
      })),
    },
  };
}

export type ArticleAuthorJsonLd = {
  name: string;
  jobTitle?: string;
};

export type ArticleJsonLdInput = {
  headline: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified: string;
  aboutName?: string;
  author?: ArticleAuthorJsonLd;
};

export function articleJsonLd({
  headline,
  description,
  url,
  image,
  datePublished,
  dateModified,
  aboutName,
  author,
}: ArticleJsonLdInput) {
  const pageUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  const publisher = {
    "@type": "Organization",
    name: "Huntlo",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/huntlologo.png` },
  };
  const authorEntity = author
    ? {
        "@type": "Person" as const,
        name: author.name,
        ...(author.jobTitle ? { jobTitle: author.jobTitle } : {}),
      }
    : publisher;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: pageUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    image: [absoluteOgImageFromPath(image)],
    datePublished,
    dateModified,
    inLanguage: "en",
    author: authorEntity,
    publisher,
    ...(aboutName ? { about: { "@type": "Thing", name: aboutName } } : {}),
  };
}

export type DefinedTermJsonLdInput = {
  name: string;
  description: string;
  url: string;
};

export function definedTermJsonLd({ name, description, url }: DefinedTermJsonLdInput) {
  const pageUrl = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name,
    description,
    url: pageUrl,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "Huntlo AI Hiring Knowledge Centre",
      url: `${SITE_URL}/learn`,
    },
  };
}

export type VideoObjectJsonLdInput = {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate?: string;
  contentUrl?: string;
  embedUrl: string;
};

/** VideoObject for pages that embed a product demo (e.g. /demo). */
export function videoObjectJsonLd({
  name,
  description,
  thumbnailUrl,
  uploadDate = "2025-01-01",
  contentUrl,
  embedUrl,
}: VideoObjectJsonLdInput) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: absoluteOgImageFromPath(thumbnailUrl),
    uploadDate,
    embedUrl,
    ...(contentUrl ? { contentUrl } : {}),
    publisher: HUNTLO_ORG,
  };
}

function absoluteOgImageFromPath(path: string) {
  return path.startsWith("http") ? path : `${SITE_URL}${path}`;
}

export function breadcrumbJsonLd(items: BreadcrumbSchemaItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.href ? { item: item.href.startsWith("http") ? item.href : `${SITE_URL}${item.href}` } : {}),
    })),
  };
}

export function flattenFaqSectionsForSchema(
  sections: { items: { question: string; answer: string; bullets?: string[] }[] }[]
): FaqSchemaItem[] {
  return sections.flatMap((section) =>
    section.items.map((item) => ({
      question: item.question,
      answer: item.bullets?.length
        ? `${item.answer} ${item.bullets.join(". ")}.`
        : item.answer,
    }))
  );
}
