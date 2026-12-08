import type { Metadata } from "next";

/** Canonical origin (www) — apex huntlo.ai redirects here; OG URLs must not 307-redirect for WhatsApp. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.huntlo.ai";

/** OG images in `public/og_image/` — filenames with spaces are URL-encoded. */
export const OG_IMAGES = {
  platform: "/og_image/Platform.jpg",
  solutions: "/og_image/Solutions.jpg",
  pricing: "/og_image/Pricing.jpg",
  blog: "/og_image/Blog.jpg",
  resources: "/og_image/Resources.jpg",
  bookDemo: "/og_image/Book%20a%20Demo.jpg",
  careers: "/og_image/Careers.jpg",
  about: "/og_image/About.jpg",
  documentation: "/og_image/Documentation.jpg",
  faqs: "/og_image/FAQs.jpg",
  login: "/og_image/Login.jpg",
  home: "/og_image/home.jpg",
  aiVoiceRecruiter: "/og_image/ai-voice-recruiter.jpg",
  platformVoiceAi: "/og_image/platform-voice-ai.jpg",
  capabilitiesAiVoiceInterviews: "/og_image/capabilities-ai-voice-interviews.jpg",
  aiVoiceBpoRecruitment: "/og_image/ai-voice-bpo-recruitment.jpg",
  joiningConfirmation: "/og_image/joining-confirmation.jpg",
  compare: "/og_image/compare.jpg",
  compareHub: "/og_image/compare-hub.jpg",
  screening: "/og_image/screening.jpg",
  platformHub: "/og_image/platform-hub.jpg",
  conversationIntelligence: "/og_image/conversation-intelligence.jpg",
  aiHiringInfrastructure: "/og_image/ai-hiring-infrastructure.jpg",
  staffingAgencies: "/og_image/staffing-agencies.jpg",
  inAiRecruitingAgent: "/og_image/in-ai-recruiting-agent.jpg",
  inAiVoiceCandidateScreening: "/og_image/in-ai-voice-candidate-screening.jpg",
  inAiVoiceDeliveryPartnerHiring: "/og_image/in-ai-voice-delivery-partner-hiring.jpg",
  inAiVoiceCandidateDatabaseReactivation: "/og_image/in-ai-voice-candidate-database-reactivation.jpg",
  aiHiringAgents: "/og_image/ai-hiring-agents.jpg",
  aiOnboardingAgents: "/og_image/ai-onboarding-agents.jpg",
  aiRetentionAgents: "/og_image/ai-retention-agents.jpg",
  pricingVoice: "/og_image/pricing-voice.jpg",
  aboutVoice: "/og_image/about-voice.jpg",
  faqsVoice: "/og_image/faqs-voice.jpg",
} as const;

/** Fallback when a page has no dedicated OG image in `public/og_image/`. */
export const DEFAULT_OG_IMAGE = OG_IMAGES.platform;

export type OgImageKey = keyof typeof OG_IMAGES;

export function absoluteUrl(path = ""): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  // Self-referencing home canonical uses a trailing slash (https://www.huntlo.ai/).
  return normalized === "/" || normalized === "" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function absoluteOgImage(ogImagePath: string): string {
  return `${SITE_URL}${ogImagePath}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  /** Open Graph title — defaults to `title`. */
  ogTitle?: string;
  /** Open Graph description — defaults to `description`. */
  ogDescription?: string;
  /** Twitter card title — defaults to `title`. */
  twitterTitle?: string;
  /** Twitter card description — defaults to `description`. */
  twitterDescription?: string;
  /** Defaults to `DEFAULT_OG_IMAGE` (`/og_image/Platform.jpg`). */
  ogImage?: string;
  /** Open Graph / Twitter image alt — defaults to OG title. */
  ogImageAlt?: string;
  /** Open Graph site_name — defaults to Huntlo. */
  siteName?: string;
  path?: string;
};

export function buildPageMetadata({
  title,
  description,
  ogTitle,
  ogDescription,
  twitterTitle,
  twitterDescription,
  ogImage,
  ogImageAlt,
  siteName = "Huntlo",
  path = "",
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const imagePath = String(ogImage || "").trim() || DEFAULT_OG_IMAGE;
  const imageUrl = absoluteOgImage(imagePath);
  const resolvedOgTitle = ogTitle || title;
  const ogDesc = ogDescription || description;
  const resolvedTwitterTitle = twitterTitle || title;
  const twitterDesc = twitterDescription || description;
  const imageAlt = ogImageAlt || resolvedOgTitle;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
    },
    robots: {
      index: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false",
      follow: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false",
    },
    openGraph: {
      title: resolvedOgTitle,
      description: ogDesc,
      url,
      siteName,
      type: "website",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTwitterTitle,
      description: twitterDesc,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  };
}
