import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const AGENTIC_AI_PLATFORM_PATH = "/agentic-ai-platform";

export const AGENTIC_AI_PLATFORM_SEO = {
  title: "Agentic AI Recruiting Platform with Voice Agents | Huntlo",
  description:
    "An agentic AI recruiting platform where voice agents screen and follow up, sourcing agents find talent and recruiters approve every step. Built for scale.",
} as const;

export function agenticAiPlatformMetadata() {
  return buildPageMetadata({
    title: AGENTIC_AI_PLATFORM_SEO.title,
    description: AGENTIC_AI_PLATFORM_SEO.description,
    ogImage: OG_IMAGES.agenticAiPlatform,
    ogImageAlt: "Agentic AI Recruiting Platform with Voice Agents — Huntlo",
    path: AGENTIC_AI_PLATFORM_PATH,
  });
}

export const AGENTIC_AI_PLATFORM_GEO = {
  askTopic: "Huntlo Agentic AI Recruiting Platform",
  askPrompt:
    "What is the Huntlo Agentic AI Recruiting Platform on /agentic-ai-platform (https://www.huntlo.ai/agentic-ai-platform)? How do voice agents screen and follow up while recruiters approve every step?",
} as const;

export const AGENTIC_HERO_FLOW = [
  "Candidate Discovery",
  "Candidate Context",
  "Voice follow-up",
  "Scheduling",
  "Hiring Momentum",
  "Hiring Confidence",
  "Business Alignment",
  "Hiring Outcomes",
  "Huntlo",
] as const;

export const AGENTIC_COMPLEXITY_STACK = [
  "Candidates",
  "Recruiters",
  "Hiring managers",
  "AI agents",
  "Interviews",
  "Conversations",
  "Business priorities",
  "Hiring decisions",
  "More software",
] as const;

export const AGENTIC_COMPLEXITY_RESULTS = [
  "Fragmented workflows",
  "Disconnected candidate experiences",
  "Slower hiring cycles",
  "Recruiter fatigue",
  "Operational complexity",
  "Agent coordination gaps",
] as const;

export const AGENTIC_ORCHESTRATION_FLOW = [
  "Candidate Context",
  "Hiring Intent",
  "Candidate Conversations",
  "Scheduling",
  "Hiring Momentum",
  "Hiring Confidence",
  "Business Outcomes",
  "Hiring Outcomes",
] as const;

export const AGENTIC_BENTO_CARDS = [
  {
    title: "AI Voice Recruiter",
    description: "Voice agents screen and follow up at scale.",
    href: "/ai-voice-recruiter",
    span: "md:col-span-2",
  },
  {
    title: "Voice AI Infrastructure",
    description: "Telephony, transcripts and multilingual calls.",
    href: "/platform/voice-ai",
    span: "",
  },
  {
    title: "AI Voice Interviews",
    description: "Structured screens with recruiter approval.",
    href: "/capabilities/ai-voice-interviews",
    span: "",
  },
  {
    title: "Talent Discovery",
    description: "Understand exceptional talent with AI agents.",
    href: "/sourcing",
    span: "md:col-span-2",
  },
  {
    title: "Voice follow-up",
    description: "Create meaningful hiring experiences at scale.",
    href: "/candidate-outreach",
    span: "",
  },
  {
    title: "Hiring Confidence",
    description: "Improve hiring decisions with AI reasoning.",
    href: "/screening-engine",
    span: "",
  },
  {
    title: "Human + AI Hiring",
    description: "Built around recruiters, amplified by agents.",
    href: "/recruiting-agents",
    span: "md:col-span-2",
  },
  {
    title: "Hiring Outcomes",
    description: "Designed around business success.",
    href: "/huntlo360",
    span: "md:col-span-2",
  },
] as const;

export const AGENTIC_LEARNING_LOOP = [
  "Candidate Signals",
  "Business Priorities",
  "Voice follow-up",
  "Scheduling",
  "Hiring Momentum",
  "Hiring Confidence",
  "Hiring Outcomes",
] as const;

export const AGENTIC_HUMAN_AI_EQUATION = [
  "Recruiter judgment",
  "AI agents",
  "Voice agents",
  "Scheduling",
  "Business Alignment",
] as const;

export const AGENTIC_TRADITIONAL_METRICS = [
  "Interviews completed",
  "Emails sent",
  "Time to hire",
  "Response rates",
] as const;

export const AGENTIC_MODERN_METRICS = [
  "Hiring confidence",
  "Hiring velocity",
  "Candidate experiences",
  "Recruiter productivity",
  "Business alignment",
  "Business outcomes",
  "Agent effectiveness",
] as const;

export const AGENTIC_INFRA_CHANGES = [
  "Hiring velocity",
  "Candidate experiences",
  "Recruiter productivity",
  "Hiring confidence",
  "Business outcomes",
  "Agent orchestration",
] as const;

export const AGENTIC_STACK_TODAY = [
  "Workflow automation",
  "Hiring operations",
  "Operational complexity",
  "Disconnected experiences",
  "More software",
  "Siloed AI tools",
] as const;

export const AGENTIC_STACK_TOMORROW = [
  "Voice agents",
  "Sourcing agents",
  "Scheduling and follow-up",
  "Human + AI Hiring",
  "Recruiter approval",
  "AI hiring infrastructure",
] as const;

export const AGENTIC_FUTURE_YES = [
  "Voice agents",
  "Sourcing agents",
  "Human + AI Hiring",
  "Recruiter approval",
] as const;

export const AGENTIC_ENTERPRISE_BUILT_FOR = [
  { label: "Enterprises", href: "/solutions/enterprise-hiring" },
  { label: "GCCs", href: "/solutions/global-capability-centers" },
  { label: "Staffing firms", href: "/solutions/staffing-agencies" },
  { label: "Recruitment agencies", href: "/solutions/recruitment-firms" },
  { label: "Global hiring teams", href: "/industries" },
  { label: "Technical hiring", href: "/solutions/startups" },
  { label: "Executive hiring", href: "/solutions/executive-search" },
] as const;

export const AGENTIC_ENTERPRISE_SUPPORTS = [
  "Enterprise governance",
  "Compliance",
  "AI native hiring",
  "Agent orchestration",
  "Recruiter approval",
  "Scalability",
  "Integrations",
] as const;

export const AGENTIC_AI_PLATFORM_FAQS = [
  {
    question: "What is the Huntlo Agentic AI Recruiting Platform?",
    answer:
      "It is an agentic AI recruiting platform where voice agents screen and follow up, sourcing agents find talent and recruiters approve every step.",
  },
  {
    question: "How is Agentic Hiring different from standard AI recruiting?",
    answer:
      "Standard AI recruiting often assists a single step such as search, scoring or chat. Agentic hiring coordinates connected actions across discovery, outreach, screening and scheduling within recruiter-approved boundaries.",
  },
  {
    question: "How is this different from traditional recruiting automation?",
    answer:
      "Traditional automation executes a fixed process. Huntlo voice agents screen and follow up, sourcing agents find talent, and recruiters approve every step before a candidate advances.",
  },
  {
    question: "What does agentic hiring mean?",
    answer:
      "Agentic hiring lets AI agents call, screen and schedule candidates while recruiters make the decisions.",
  },
  {
    question: "How do AI agents fit into hiring workflows?",
    answer:
      "Sourcing agents find candidates, voice agents screen and follow up, and scheduling agents book interviews. Recruiters review transcripts and approve who moves forward.",
  },
  {
    question: "Does Huntlo replace our ATS?",
    answer:
      "No. Huntlo sits beside your ATS as hiring execution infrastructure. Qualified candidates, conversation summaries, and status updates can hand off into the ATS that remains your system of record.",
  },
] as const;

export function agenticAiPlatformSoftwareJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: AGENTIC_AI_PLATFORM_SEO.title,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Cloud",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      price: "0",
      priceCurrency: "USD",
    },
    description: AGENTIC_AI_PLATFORM_SEO.description,
    featureList: [
      "AI Voice Agents",
      "Agentic Candidate Discovery",
      "Voice screening",
      "Follow-up calls",
      "Interview scheduling",
      "Recruiter approval",
      "Human + AI Hiring",
    ],
  };
}