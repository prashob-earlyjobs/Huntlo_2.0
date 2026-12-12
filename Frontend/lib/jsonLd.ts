import { SITE_URL } from "@/lib/siteMetadata";
import { AGENTIC_AI_PLATFORM_FAQS, AGENTIC_AI_PLATFORM_SEO } from "@/lib/agenticAiPlatform";
import {
  AGENTIC_AI_RECRUITING_SOFTWARE_FAQS,
  AGENTIC_AI_RECRUITING_SOFTWARE_SEO,
} from "@/lib/agenticAiRecruitingSoftware";
import { AGENTIC_HIRING_FAQS, AGENTIC_HIRING_SEO } from "@/lib/agenticHiring";
import {
  AI_CANDIDATE_RE_ENGAGEMENT_FAQS,
  AI_CANDIDATE_RE_ENGAGEMENT_SEO,
} from "@/lib/aiCandidateReEngagement";
import {
  AI_CONTRACT_STAFFING_AUTOMATION_FAQS,
  AI_CONTRACT_STAFFING_AUTOMATION_SEO,
} from "@/lib/aiContractStaffingAutomation";
import { AI_INTERVIEW_AGENT_FAQS, AI_INTERVIEW_AGENT_SEO } from "@/lib/aiInterviewAgent";
import {
  AI_INTERVIEW_SCHEDULING_AUTOMATION_FAQS,
  AI_INTERVIEW_SCHEDULING_AUTOMATION_SEO,
} from "@/lib/aiInterviewSchedulingAutomation";
import {
  AI_RECRUITING_AGENTS_FAQS,
  AI_RECRUITING_AGENTS_SEO,
} from "@/lib/aiRecruitingAgents";
import {
  AI_RECRUITMENT_CALL_MANAGEMENT_FAQS,
  AI_RECRUITMENT_CALL_MANAGEMENT_SEO,
} from "@/lib/aiRecruitmentCallManagement";
import {
  AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_FAQS,
  AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_SEO,
} from "@/lib/aiRecruitmentCallingStaffingAgencies";
import { AI_SCHEDULING_AGENT_FAQS, AI_SCHEDULING_AGENT_SEO } from "@/lib/aiSchedulingAgent";
import { AI_SCREENING_AGENT_FAQS, AI_SCREENING_AGENT_SEO } from "@/lib/aiScreeningAgent";
import {
  AI_VOICE_CAMPUS_FRESHER_HIRING_FAQS,
  AI_VOICE_CAMPUS_FRESHER_HIRING_SEO,
} from "@/lib/aiVoiceCampusFresherHiring";
import {
  AI_VOICE_CANDIDATE_FOLLOW_UP_FAQS,
  AI_VOICE_CANDIDATE_FOLLOW_UP_SEO,
} from "@/lib/aiVoiceCandidateFollowUp";
import {
  AI_VOICE_INTERVIEW_REMINDER_CALLS_FAQS,
  AI_VOICE_INTERVIEW_REMINDER_CALLS_SEO,
} from "@/lib/aiVoiceInterviewReminderCalls";
import {
  AI_VOICE_INTERVIEW_SCHEDULING_FAQS,
  AI_VOICE_INTERVIEW_SCHEDULING_SEO,
} from "@/lib/aiVoiceInterviewScheduling";
import {
  AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_FAQS,
  AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_SEO,
} from "@/lib/aiVoiceRecruitmentLogisticsWarehouse";
import {
  AI_VOICE_SECURITY_FACILITY_STAFFING_FAQS,
  AI_VOICE_SECURITY_FACILITY_STAFFING_SEO,
} from "@/lib/aiVoiceSecurityFacilityStaffing";
import { CANDIDATE_OUTREACH_FAQS, CANDIDATE_OUTREACH_SEO } from "@/lib/candidateOutreach";
import { CAPABILITIES_HUB_FAQS, CAPABILITIES_SEO } from "@/lib/capabilities";
import { CAPABILITY_STAGES } from "@/lib/capabilityEvidence";
import { capabilityPath, getCapabilityPage } from "@/lib/capabilityPages";
import {
  FOLLOW_UP_AUTOMATION_FAQS,
  FOLLOW_UP_AUTOMATION_SEO,
} from "@/lib/followUpAutomation";
import { HIRING_OS_FAQS, HIRING_OS_SEO } from "@/lib/hiringOs";
import {
  INTERVIEW_SCHEDULING_FAQS,
  INTERVIEW_SCHEDULING_SEO,
} from "@/lib/interviewScheduling";
import {
  PLATFORM_AI_ENGAGEMENT,
  PLATFORM_AI_ENGAGEMENT_SEO,
} from "@/lib/platform/aiEngagement";
import {
  PLATFORM_AI_SOURCING,
  PLATFORM_AI_SOURCING_SEO,
} from "@/lib/platform/aiSourcing";
import {
  RECRUITING_AGENTS_FAQS,
  RECRUITING_AGENTS_SEO,
} from "@/lib/recruitingAgents";
import {
  RECRUITMENT_AGENCY_AUTOMATION_FAQS,
  RECRUITMENT_AGENCY_AUTOMATION_SEO,
} from "@/lib/recruitmentAgencyAutomation";
import {
  RECRUITMENT_OPERATIONS_FAQS,
  RECRUITMENT_OPERATIONS_SEO,
} from "@/lib/recruitmentOperations";
import { SOURCING_FAQS, SOURCING_SEO } from "@/lib/sourcing";
import { TALENT_OPERATIONS_FAQS, TALENT_OPERATIONS_SEO } from "@/lib/talentOperations";
import {
  WHATSAPP_RECRUITING_FAQS,
  WHATSAPP_RECRUITING_SEO,
} from "@/lib/whatsappRecruiting";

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
  /** Named Person reviewer for E-E-A-T (optional). */
  reviewerName?: string;
  /** ISO-8601 date (YYYY-MM-DD). */
  datePublished?: string;
  /** ISO-8601 date (YYYY-MM-DD). */
  dateModified?: string;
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
  reviewerName,
  datePublished,
  dateModified,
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
        ...(reviewerName
          ? { reviewedBy: { "@type": "Person", name: reviewerName } }
          : {}),
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
        mainEntityOfPage: url,
        ...(datePublished ? { datePublished } : {}),
        ...(dateModified ? { dateModified } : {}),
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
    "@id": "https://www.huntlo.ai/#organization",
    name: "Huntlo",
    url: "https://www.huntlo.ai/",
    logo: "https://www.huntlo.ai/huntlologo.png",
    description:
      "Huntlo's AI voice agents call, screen, schedule and follow up with candidates and employees in Hindi, English and regional languages, with recruiters in charge.",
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
  "@id": "https://www.huntlo.ai/#organization",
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
  url: "https://www.huntlo.ai/",
  publisher: { "@id": "https://www.huntlo.ai/#organization" },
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
    "@id": "https://www.huntlo.ai/#organization",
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

/** Canonical entity ids defined by the homepage Organization + WebSite graph. */
export const HUNTLO_ORGANIZATION_ID = "https://www.huntlo.ai/#organization";
export const HUNTLO_WEBSITE_ID = "https://www.huntlo.ai/#website";

export type MarketingJsonLdFaq = {
  question: string;
  answer: string;
};

export type MarketingJsonLdItem = {
  name: string;
  url?: string;
};

export type MarketingJsonLdTemplate =
  | "collection"
  | "software"
  | "software-list"
  | "service-us"
  | "service-in";

export type MarketingJsonLdPage = {
  path: string;
  name: string;
  description: string;
  template: MarketingJsonLdTemplate;
  serviceType?: string;
  items?: MarketingJsonLdItem[];
  faqs?: MarketingJsonLdFaq[];
};

const MARKETING_SITE_ORIGIN = "https://www.huntlo.ai";
const MARKETING_PRICING_URL = "https://www.huntlo.ai/pricing";

/** Live /pricing still offers the 7-day free trial. */
export const SEVEN_DAY_FREE_TRIAL_AVAILABLE = true;

type MarketingJsonLdNode = Record<string, unknown>;

function marketingPageUrl(path: string) {
  return `${MARKETING_SITE_ORIGIN}${path}`;
}

function marketingBreadcrumbItems(page: MarketingJsonLdPage) {
  const url = marketingPageUrl(page.path);
  const home = { name: "Home", item: `${MARKETING_SITE_ORIGIN}/` };

  if (page.path.startsWith("/platform/")) {
    return [
      home,
      { name: "Platform", item: `${MARKETING_SITE_ORIGIN}/platform` },
      { name: page.name, item: url },
    ];
  }

  if (page.path.startsWith("/us/")) {
    return [
      home,
      { name: "United States", item: `${MARKETING_SITE_ORIGIN}/` },
      { name: page.name, item: url },
    ];
  }

  if (page.path.startsWith("/in/")) {
    return [
      home,
      { name: "India", item: `${MARKETING_SITE_ORIGIN}/in/ai-recruiting-agent` },
      { name: page.name, item: url },
    ];
  }

  return [home, { name: page.name, item: url }];
}

function marketingBreadcrumbList(page: MarketingJsonLdPage): MarketingJsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: marketingBreadcrumbItems(page).map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };
}

function marketingItemList(
  name: string,
  items: MarketingJsonLdItem[],
): MarketingJsonLdNode {
  return {
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { url: item.url } : {}),
    })),
  };
}

function marketingFaqPage(faqs: MarketingJsonLdFaq[]): MarketingJsonLdNode {
  return {
    "@type": "FAQPage",
    publisher: { "@id": HUNTLO_ORGANIZATION_ID },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

function marketingSoftwareApplication(
  page: MarketingJsonLdPage,
  url: string,
): MarketingJsonLdNode {
  const node: MarketingJsonLdNode = {
    "@type": "SoftwareApplication",
    name: page.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: page.description,
    url,
    publisher: { "@id": HUNTLO_ORGANIZATION_ID },
  };

  if (SEVEN_DAY_FREE_TRIAL_AVAILABLE) {
    node.offers = {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "7-day free trial",
      url: MARKETING_PRICING_URL,
    };
  }

  return node;
}

function marketingServiceNode(
  page: MarketingJsonLdPage,
  url: string,
  areaServed: "United States" | "India",
): MarketingJsonLdNode {
  const node: MarketingJsonLdNode = {
    "@type": "Service",
    name: page.name,
    serviceType: page.serviceType,
    description: page.description,
    provider: { "@id": HUNTLO_ORGANIZATION_ID },
    url,
    areaServed: { "@type": "Country", name: areaServed },
  };

  if (areaServed === "India") {
    node.availableLanguage = ["en", "hi", "regional languages"];
  }

  return node;
}

/**
 * One @graph for a listed marketing page.
 * References Organization and WebSite by the homepage @id values.
 */
export function buildJsonLd(page: MarketingJsonLdPage) {
  const url = marketingPageUrl(page.path);
  const graph: MarketingJsonLdNode[] = [];

  if (page.template === "collection") {
    graph.push({
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: page.name,
      description: page.description,
      isPartOf: { "@id": HUNTLO_WEBSITE_ID },
      publisher: { "@id": HUNTLO_ORGANIZATION_ID },
    });
    graph.push(marketingItemList(page.name, page.items ?? []));
  } else {
    graph.push({
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.name,
      description: page.description,
      isPartOf: { "@id": HUNTLO_WEBSITE_ID },
      publisher: { "@id": HUNTLO_ORGANIZATION_ID },
    });

    if (page.template === "software" || page.template === "software-list") {
      graph.push(marketingSoftwareApplication(page, url));
    }

    if (page.template === "software-list") {
      graph.push(marketingItemList(page.name, page.items ?? []));
    }

    if (page.template === "service-us") {
      graph.push(marketingServiceNode(page, url, "United States"));
    }

    if (page.template === "service-in") {
      graph.push(marketingServiceNode(page, url, "India"));
    }
  }

  if (page.faqs?.length) {
    graph.push(marketingFaqPage(page.faqs));
  }

  graph.push(marketingBreadcrumbList(page));

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function faqsOf(
  items: readonly { question: string; answer: string }[],
): MarketingJsonLdFaq[] {
  return items.map((item) => ({
    question: item.question,
    answer: item.answer,
  }));
}

/** 13 capability cards linked on /capabilities, in rendered order. */
const CAPABILITY_HUB_ITEMS: MarketingJsonLdItem[] = CAPABILITY_STAGES.flatMap(
  (stage) =>
    stage.slugs.flatMap((slug) => {
      const page = getCapabilityPage(slug);
      if (!page) return [];
      return [
        {
          name: page.name,
          url: `${MARKETING_SITE_ORIGIN}${capabilityPath(slug)}`,
        },
      ];
    }),
);

/** Integrations listed on /integrations. Cards are not individually linked. */
const INTEGRATION_LIST_ITEMS: MarketingJsonLdItem[] = [
  { name: "Zoho Recruit" },
  { name: "Greenhouse" },
  { name: "Workday" },
  { name: "Gmail" },
  { name: "WhatsApp" },
  { name: "Calendly" },
  { name: "Telephony" },
  { name: "LinkedIn" },
];

const RECRUITING_AGENT_LIST_ITEMS: MarketingJsonLdItem[] = [
  { name: "AI Recruiting Agent", url: `${MARKETING_SITE_ORIGIN}/ai-recruiting-agent` },
  { name: "AI Screening Agent", url: `${MARKETING_SITE_ORIGIN}/ai-screening-agent` },
  { name: "AI Interview Agent", url: `${MARKETING_SITE_ORIGIN}/ai-interview-agent` },
  { name: "AI Scheduling Agent", url: `${MARKETING_SITE_ORIGIN}/ai-scheduling-agent` },
  { name: "AI Sourcing Agent", url: `${MARKETING_SITE_ORIGIN}/ai-sourcing-agent` },
  { name: "AI Outreach Agent", url: `${MARKETING_SITE_ORIGIN}/ai-outreach-agent` },
  { name: "AI Voice Recruiter", url: `${MARKETING_SITE_ORIGIN}/ai-voice-recruiter` },
  { name: "Voice AI Infrastructure", url: `${MARKETING_SITE_ORIGIN}/platform/voice-ai` },
  { name: "Agentic Hiring", url: `${MARKETING_SITE_ORIGIN}/agentic-hiring` },
  { name: "Agentic AI Platform", url: `${MARKETING_SITE_ORIGIN}/agentic-ai-platform` },
];

const INTEGRATIONS_TITLE =
  "Integrations: ATS, WhatsApp, Calendars & Telephony | Huntlo";
const INTEGRATIONS_DESCRIPTION =
  "Connect Huntlo's AI voice agents to your ATS, WhatsApp, Gmail, Calendly and phone numbers so calls, transcripts and outcomes sync where recruiters work.";

const MARKETING_JSON_LD_PAGES: MarketingJsonLdPage[] = [
  {
    path: "/capabilities",
    name: schemaDisplayName(CAPABILITIES_SEO.title),
    description: CAPABILITIES_SEO.description,
    template: "collection",
    items: CAPABILITY_HUB_ITEMS,
    faqs: faqsOf(CAPABILITIES_HUB_FAQS),
  },
  {
    path: "/sourcing",
    name: schemaDisplayName(SOURCING_SEO.title),
    description: SOURCING_SEO.description,
    template: "software",
    faqs: faqsOf(SOURCING_FAQS),
  },
  {
    path: "/candidate-outreach",
    name: schemaDisplayName(CANDIDATE_OUTREACH_SEO.title),
    description: CANDIDATE_OUTREACH_SEO.description,
    template: "software",
    faqs: faqsOf(CANDIDATE_OUTREACH_FAQS),
  },
  {
    path: "/integrations",
    name: schemaDisplayName(INTEGRATIONS_TITLE),
    description: INTEGRATIONS_DESCRIPTION,
    template: "software-list",
    items: INTEGRATION_LIST_ITEMS,
  },
  {
    path: "/hiring-os",
    name: schemaDisplayName(HIRING_OS_SEO.title),
    description: HIRING_OS_SEO.description,
    template: "software",
    faqs: faqsOf(HIRING_OS_FAQS),
  },
  {
    path: "/agentic-hiring",
    name: schemaDisplayName(AGENTIC_HIRING_SEO.title),
    description: AGENTIC_HIRING_SEO.description,
    template: "software",
    faqs: faqsOf(AGENTIC_HIRING_FAQS),
  },
  {
    path: "/agentic-ai-platform",
    name: schemaDisplayName(AGENTIC_AI_PLATFORM_SEO.title),
    description: AGENTIC_AI_PLATFORM_SEO.description,
    template: "software",
    faqs: faqsOf(AGENTIC_AI_PLATFORM_FAQS),
  },
  {
    path: "/talent-operations",
    name: schemaDisplayName(TALENT_OPERATIONS_SEO.title),
    description: TALENT_OPERATIONS_SEO.description,
    template: "software",
    faqs: faqsOf(TALENT_OPERATIONS_FAQS),
  },
  {
    path: "/recruitment-operations",
    name: schemaDisplayName(RECRUITMENT_OPERATIONS_SEO.title),
    description: RECRUITMENT_OPERATIONS_SEO.description,
    template: "software",
    faqs: faqsOf(RECRUITMENT_OPERATIONS_FAQS),
  },
  {
    path: "/whatsapp-recruiting",
    name: schemaDisplayName(WHATSAPP_RECRUITING_SEO.title),
    description: WHATSAPP_RECRUITING_SEO.description,
    template: "software",
    faqs: faqsOf(WHATSAPP_RECRUITING_FAQS),
  },
  {
    path: "/interview-scheduling",
    name: schemaDisplayName(INTERVIEW_SCHEDULING_SEO.title),
    description: INTERVIEW_SCHEDULING_SEO.description,
    template: "software",
    faqs: faqsOf(INTERVIEW_SCHEDULING_FAQS),
  },
  {
    path: "/follow-up-automation",
    name: schemaDisplayName(FOLLOW_UP_AUTOMATION_SEO.title),
    description: FOLLOW_UP_AUTOMATION_SEO.description,
    template: "software",
    faqs: faqsOf(FOLLOW_UP_AUTOMATION_FAQS),
  },
  {
    path: "/ai-screening-agent",
    name: schemaDisplayName(AI_SCREENING_AGENT_SEO.title),
    description: AI_SCREENING_AGENT_SEO.description,
    template: "software",
    faqs: faqsOf(AI_SCREENING_AGENT_FAQS),
  },
  {
    path: "/ai-interview-agent",
    name: schemaDisplayName(AI_INTERVIEW_AGENT_SEO.title),
    description: AI_INTERVIEW_AGENT_SEO.description,
    template: "software",
    faqs: faqsOf(AI_INTERVIEW_AGENT_FAQS),
  },
  {
    path: "/ai-scheduling-agent",
    name: schemaDisplayName(AI_SCHEDULING_AGENT_SEO.title),
    description: AI_SCHEDULING_AGENT_SEO.description,
    template: "software",
    faqs: faqsOf(AI_SCHEDULING_AGENT_FAQS),
  },
  {
    path: "/recruiting-agents",
    name: schemaDisplayName(RECRUITING_AGENTS_SEO.title),
    description: RECRUITING_AGENTS_SEO.description,
    template: "software-list",
    items: RECRUITING_AGENT_LIST_ITEMS,
    faqs: faqsOf(RECRUITING_AGENTS_FAQS),
  },
  {
    path: "/platform/ai-sourcing",
    name: schemaDisplayName(PLATFORM_AI_SOURCING_SEO.title),
    description: PLATFORM_AI_SOURCING_SEO.description,
    template: "software",
    faqs: faqsOf(PLATFORM_AI_SOURCING.faqs),
  },
  {
    path: "/platform/ai-engagement",
    name: schemaDisplayName(PLATFORM_AI_ENGAGEMENT_SEO.title),
    description: PLATFORM_AI_ENGAGEMENT_SEO.description,
    template: "software",
    faqs: faqsOf(PLATFORM_AI_ENGAGEMENT.faqs),
  },
  {
    path: "/us/agentic-ai-recruiting-software",
    name: schemaDisplayName(AGENTIC_AI_RECRUITING_SOFTWARE_SEO.title),
    description: AGENTIC_AI_RECRUITING_SOFTWARE_SEO.description,
    template: "service-us",
    serviceType: "agentic AI recruiting software",
    faqs: faqsOf(AGENTIC_AI_RECRUITING_SOFTWARE_FAQS),
  },
  {
    path: "/us/ai-interview-scheduling-automation",
    name: schemaDisplayName(AI_INTERVIEW_SCHEDULING_AUTOMATION_SEO.title),
    description: AI_INTERVIEW_SCHEDULING_AUTOMATION_SEO.description,
    template: "service-us",
    serviceType: "interview scheduling automation",
    faqs: faqsOf(AI_INTERVIEW_SCHEDULING_AUTOMATION_FAQS),
  },
  {
    path: "/us/ai-candidate-re-engagement",
    name: schemaDisplayName(AI_CANDIDATE_RE_ENGAGEMENT_SEO.title),
    description: AI_CANDIDATE_RE_ENGAGEMENT_SEO.description,
    template: "service-us",
    serviceType: "candidate re-engagement",
    faqs: faqsOf(AI_CANDIDATE_RE_ENGAGEMENT_FAQS),
  },
  {
    path: "/us/ai-contract-staffing-automation",
    name: schemaDisplayName(AI_CONTRACT_STAFFING_AUTOMATION_SEO.title),
    description: AI_CONTRACT_STAFFING_AUTOMATION_SEO.description,
    template: "service-us",
    serviceType: "contract staffing automation",
    faqs: faqsOf(AI_CONTRACT_STAFFING_AUTOMATION_FAQS),
  },
  {
    path: "/us/ai-recruiting-agents",
    name: schemaDisplayName(AI_RECRUITING_AGENTS_SEO.title),
    description: AI_RECRUITING_AGENTS_SEO.description,
    template: "service-us",
    serviceType: "AI recruiting agents",
    faqs: faqsOf(AI_RECRUITING_AGENTS_FAQS),
  },
  {
    path: "/us/recruitment-agency-automation",
    name: schemaDisplayName(RECRUITMENT_AGENCY_AUTOMATION_SEO.title),
    description: RECRUITMENT_AGENCY_AUTOMATION_SEO.description,
    template: "service-us",
    serviceType: "recruitment agency automation",
    faqs: faqsOf(RECRUITMENT_AGENCY_AUTOMATION_FAQS),
  },
  {
    path: "/in/ai-voice-interview-reminder-calls",
    name: schemaDisplayName(AI_VOICE_INTERVIEW_REMINDER_CALLS_SEO.title),
    description: AI_VOICE_INTERVIEW_REMINDER_CALLS_SEO.description,
    template: "service-in",
    serviceType: "AI interview reminder calls",
    faqs: faqsOf(AI_VOICE_INTERVIEW_REMINDER_CALLS_FAQS),
  },
  {
    path: "/in/ai-voice-security-facility-staffing",
    name: schemaDisplayName(AI_VOICE_SECURITY_FACILITY_STAFFING_SEO.title),
    description: AI_VOICE_SECURITY_FACILITY_STAFFING_SEO.description,
    template: "service-in",
    serviceType: "security guard hiring",
    faqs: faqsOf(AI_VOICE_SECURITY_FACILITY_STAFFING_FAQS),
  },
  {
    path: "/in/ai-voice-interview-scheduling",
    name: schemaDisplayName(AI_VOICE_INTERVIEW_SCHEDULING_SEO.title),
    description: AI_VOICE_INTERVIEW_SCHEDULING_SEO.description,
    template: "service-in",
    serviceType: "AI voice interview scheduling",
    faqs: faqsOf(AI_VOICE_INTERVIEW_SCHEDULING_FAQS),
  },
  {
    path: "/in/ai-recruitment-calling-staffing-agencies",
    name: schemaDisplayName(AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_SEO.title),
    description: AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_SEO.description,
    template: "service-in",
    serviceType: "AI recruitment calling",
    faqs: faqsOf(AI_RECRUITMENT_CALLING_STAFFING_AGENCIES_FAQS),
  },
  {
    path: "/in/ai-voice-logistics-warehouse-hiring",
    name: schemaDisplayName(AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_SEO.title),
    description: AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_SEO.description,
    template: "service-in",
    serviceType: "warehouse hiring",
    faqs: faqsOf(AI_VOICE_LOGISTICS_WAREHOUSE_HIRING_FAQS),
  },
  {
    path: "/in/ai-voice-candidate-follow-up",
    name: schemaDisplayName(AI_VOICE_CANDIDATE_FOLLOW_UP_SEO.title),
    description: AI_VOICE_CANDIDATE_FOLLOW_UP_SEO.description,
    template: "service-in",
    serviceType: "AI candidate follow-up calls",
    faqs: faqsOf(AI_VOICE_CANDIDATE_FOLLOW_UP_FAQS),
  },
  {
    path: "/in/ai-recruitment-call-management",
    name: schemaDisplayName(AI_RECRUITMENT_CALL_MANAGEMENT_SEO.title),
    description: AI_RECRUITMENT_CALL_MANAGEMENT_SEO.description,
    template: "service-in",
    serviceType: "recruitment call management",
    faqs: faqsOf(AI_RECRUITMENT_CALL_MANAGEMENT_FAQS),
  },
  {
    path: "/in/ai-voice-campus-fresher-hiring",
    name: schemaDisplayName(AI_VOICE_CAMPUS_FRESHER_HIRING_SEO.title),
    description: AI_VOICE_CAMPUS_FRESHER_HIRING_SEO.description,
    template: "service-in",
    serviceType: "campus hiring",
    faqs: faqsOf(AI_VOICE_CAMPUS_FRESHER_HIRING_FAQS),
  },
];

function getMarketingJsonLdPage(path: string): MarketingJsonLdPage {
  const page = MARKETING_JSON_LD_PAGES.find((item) => item.path === path);
  if (!page) {
    throw new Error(`Missing JSON-LD page data for ${path}`);
  }
  return page;
}

/** JSON-LD graph for one of the listed marketing pages. */
export function marketingPageJsonLd(path: string) {
  return buildJsonLd(getMarketingJsonLdPage(path));
}
