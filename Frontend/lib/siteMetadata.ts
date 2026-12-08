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
  capabilitiesAiCandidateScreening: "/og_image/capabilities-ai-candidate-screening.jpg",
  capabilitiesAiCandidateOutreach: "/og_image/capabilities-ai-candidate-outreach.jpg",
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
  capabilitiesHub: "/og_image/capabilities-hub.jpg",
  sourcing: "/og_image/sourcing.jpg",
  candidateOutreach: "/og_image/candidate-outreach.jpg",
  integrations: "/og_image/integrations.jpg",
  platformAiSourcing: "/og_image/platform-ai-sourcing.jpg",
  platformAiEngagement: "/og_image/platform-ai-engagement.jpg",
  hiringOs: "/og_image/hiring-os.jpg",
  agenticHiring: "/og_image/agentic-hiring.jpg",
  agenticAiPlatform: "/og_image/agentic-ai-platform.jpg",
  talentOperations: "/og_image/talent-operations.jpg",
  solutionsCandidateQualification: "/og_image/solutions-candidate-qualification.jpg",
  solutionsHrCoordination: "/og_image/solutions-hr-coordination.jpg",
  solutionsCandidateSourcing: "/og_image/solutions-candidate-sourcing.jpg",
  solutionsAiScreening: "/og_image/solutions-ai-screening.jpg",
  usAgenticAiRecruitingSoftware: "/og_image/us-agentic-ai-recruiting-software.jpg",
  usAiInterviewScheduling: "/og_image/us-ai-interview-scheduling.jpg",
  usAiCandidateReEngagement: "/og_image/us-ai-candidate-re-engagement.jpg",
  usAiContractStaffing: "/og_image/us-ai-contract-staffing.jpg",
  usAiRecruitingAgents: "/og_image/us-ai-recruiting-agents.jpg",
  usRecruitmentAgencyAutomation: "/og_image/us-recruitment-agency-automation.jpg",
  inAiVoiceInterviewReminders: "/og_image/in-ai-voice-interview-reminders.jpg",
  inAiVoiceSecurityFacility: "/og_image/in-ai-voice-security-facility.jpg",
  inAiVoiceInterviewScheduling: "/og_image/in-ai-voice-interview-scheduling.jpg",
  inAiVoiceRecruitmentCalling: "/og_image/in-ai-voice-recruitment-calling.jpg",
  inAiVoiceLogisticsWarehouse: "/og_image/in-ai-voice-logistics-warehouse.jpg",
  inAiVoiceCandidateFollowUp: "/og_image/in-ai-voice-candidate-follow-up.jpg",
  inAiVoiceCallManagement: "/og_image/in-ai-voice-call-management.jpg",
  inAiVoiceCampusFresher: "/og_image/in-ai-voice-campus-fresher.jpg",
  inAiVoiceRetailFrontline: "/og_image/in-ai-voice-retail-frontline.jpg",
  recruitmentOperations: "/og_image/recruitment-operations.jpg",
  whatsappRecruiting: "/og_image/whatsapp-recruiting.jpg",
  interviewScheduling: "/og_image/interview-scheduling.jpg",
  followUpAutomation: "/og_image/follow-up-automation.jpg",
  aiScreeningAgent: "/og_image/ai-screening-agent.jpg",
  aiInterviewAgent: "/og_image/ai-interview-agent.jpg",
  aiSchedulingAgent: "/og_image/ai-scheduling-agent.jpg",
  recruitingAgents: "/og_image/recruiting-agents.jpg",
  huntlo360: "/og_image/huntlo360.jpg",
  gccRecruitmentSoftware: "/og_image/gcc-recruitment-software.jpg",
  interviewCoordination: "/og_image/solutions-interview-coordination.jpg",
  preJoiningFollowUp: "/og_image/solutions-pre-joining-follow-up.jpg",
  day1Readiness: "/og_image/solutions-day-1-readiness.jpg",
  employeeCheckIns: "/og_image/solutions-employee-check-ins.jpg",
  workforceFeedback: "/og_image/solutions-workforce-feedback.jpg",
  globalCapabilityCenters: "/og_image/solutions-global-capability-centers.jpg",
  enterpriseHiring: "/og_image/solutions-enterprise-hiring.jpg",
  industriesLogisticsWarehouse: "/og_image/industries-logistics-warehouse.jpg",
  industriesEcommerceQsr: "/og_image/industries-ecommerce-qsr.jpg",
  industriesRetailQsr: "/og_image/industries-retail-qsr.jpg",
  industriesBpoCustomer: "/og_image/industries-bpo-customer.jpg",
  industriesManufacturing: "/og_image/industries-manufacturing.jpg",
  industriesStaffingRecruitment: "/og_image/industries-staffing-recruitment.jpg",
  demoVoice: "/og_image/demo-voice.jpg",
  signupVoice: "/og_image/signup-voice.jpg",
  loginVoice: "/og_image/login-voice.jpg",
  learnHub: "/og_image/learn-hub.jpg",
  learnAgenticHiring: "/og_image/learn-what-is-agentic-hiring.jpg",
  learnAiRecruitingAgents: "/og_image/learn-what-are-ai-recruiting-agents.jpg",
  learnConversationIntelligence: "/og_image/learn-conversation-intelligence.jpg",
  learnAiHiringVsAts: "/og_image/learn-ai-hiring-vs-ats.jpg",
  researchHub: "/og_image/research-hub.jpg",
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
