import type { ProductEvidence } from "@/lib/productSurfaceTypes";
import { INFRASTRUCTURE_ARCHITECTURE_SURFACE } from "@/lib/productSurfaces";
import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const AI_HIRING_INFRASTRUCTURE_PATH = "/ai-hiring-infrastructure";

export const AI_HIRING_INFRASTRUCTURE_SEO = {
  title: "AI Hiring Infrastructure Built on Voice Agents | Huntlo",
  description:
    "Huntlo is AI hiring infrastructure: voice agents, candidate intelligence and workflows that run screening, scheduling and follow-ups at any volume.",
} as const;

export const AI_HIRING_EVIDENCE: ProductEvidence = {
  eyebrow: "Definition",
  title: "What is AI Hiring Infrastructure?",
  intro:
    "AI hiring infrastructure is a connected layer where voice agents, candidate intelligence and workflows share one state. AI agents execute screening, scheduling and follow-ups across stages, and recruiters govern the system and make every hiring decision.",
  points: [
    {
      title: "Channels in, context shared",
      body: "Email, WhatsApp, calendar and voice activity lands in one candidate record instead of separate tools.",
    },
    {
      title: "Agents act across stages",
      body: "Sourcing, outreach, screening and scheduling agents read and update the same hiring context.",
    },
    {
      title: "Recruiters govern",
      body: "Approved templates, review gates, permissions and audit trails decide what agents may do.",
    },
    {
      title: "Your ATS stays in place",
      body: "The infrastructure works alongside your system of record rather than replacing it.",
    },
  ],
  surface: INFRASTRUCTURE_ARCHITECTURE_SURFACE,
};

export function aiHiringInfrastructureMetadata() {
  return buildPageMetadata({
    title: AI_HIRING_INFRASTRUCTURE_SEO.title,
    description: AI_HIRING_INFRASTRUCTURE_SEO.description,
    ogImage: OG_IMAGES.aiHiringInfrastructure,
    ogImageAlt: "AI Hiring Infrastructure Built on Voice Agents — Huntlo",
    path: AI_HIRING_INFRASTRUCTURE_PATH,
  });
}

export const AI_HIRING_GEO = {
  askTopic: "Huntlo AI hiring infrastructure",
  askPrompt:
    "What is Huntlo AI hiring infrastructure on /ai-hiring-infrastructure (https://www.huntlo.ai/ai-hiring-infrastructure)? How do voice agents, candidate intelligence and workflows run screening, scheduling and follow-ups with recruiters in control?",
} as const;

export const HERO_FLOW = [
  "People",
  "AI",
  "Voice agents",
  "Candidate screening",
  "Candidate context",
  "Conversation transcripts",
  "Recruiter review",
  "Scheduling",
  "Follow-ups",
  "Hiring outcomes",
  "Huntlo",
] as const;

export const OPERATIONAL_STACK = [
  "15+ tools",
  "Hundreds of workflows",
  "Thousands of conversations",
  "Multiple stakeholders",
  "Millions of decisions",
  "One hiring outcome",
] as const;

export const FEELS_LIKE_SOFTWARE = [
  "ATS",
  "CRM",
  "Scheduling",
  "Outreach",
  "Assessments",
  "Automation",
  "Analytics",
  "More software",
] as const;

export const FEELS_LIKE_INTELLIGENCE = [
  "Voice screening",
  "Candidate context",
  "Human + AI Hiring",
  "Shared workflows",
  "Recruiter review",
  "Hiring outcomes",
] as const;

export const HUMAN_AI_EQUATION = [
  "Human judgment",
  "Voice agents",
  "Candidate context",
  "Business alignment",
  "Shared workflows",
] as const;

export const AGENTIC_FLOW = [
  "Candidates are called",
  "Screening answers are captured",
  "Transcripts reach recruiters",
  "Interviews are scheduled",
  "Follow-ups stay on the record",
  "Recruiters review exceptions",
  "Hiring decisions stay human",
] as const;

export const AGENTIC_MANAGES = [
  "Workflows",
  "Follow-ups",
  "Interviews",
  "Candidate experiences",
  "Hiring coordination",
] as const;

export const AI_AGENTS = [
  "AI Voice Recruiter",
  "AI Screening calls",
  "Interview scheduling calls",
  "AI Hiring Agents",
  "Onboarding and retention calls",
  "Hiring outcomes",
] as const;

export const DISCOVERY_IMPROVES = [
  "Voice screening coverage",
  "Transcript review",
  "Recruiter handoff",
  "Interview scheduling",
  "Follow-up continuity",
] as const;

export const LEARNING_LOOP = [
  "Call outcomes",
  "Business priorities",
  "Recruiter review",
  "Shared workflows",
  "Candidate experience",
  "Business outcomes",
  "Hiring outcomes",
] as const;

export const BENTO_CARDS = [
  {
    title: "AI Voice Recruiter",
    description: "Call and screen applicants, then hand transcripts to recruiters.",
    href: "/ai-voice-recruiter",
    span: "md:col-span-2",
  },
  {
    title: "Voice AI platform",
    description: "Voice infrastructure for hiring and HR conversations.",
    href: "/platform/voice-ai",
    span: "",
  },
  {
    title: "Candidate screening",
    description: "Phone screens with role questions, scores and transcripts.",
    href: "/screening",
    span: "",
  },
  {
    title: "Interview scheduling",
    description: "Voice confirmation and reminder calls around booked interviews.",
    href: "/interview-scheduling",
    span: "md:col-span-2",
  },
  {
    title: "Follow-up automation",
    description: "Voice, WhatsApp and email follow-ups that keep candidates moving.",
    href: "/follow-up-automation",
    span: "",
  },
  {
    title: "AI Recruiting Agents",
    description: "Voice, sourcing and scheduling agents under recruiter rules.",
    href: "/recruiting-agents",
    span: "",
  },
  {
    title: "AI Hiring Agents",
    description: "Hiring conversations that qualify applicants and book interviews.",
    href: "/solutions/ai-hiring-agents",
    span: "md:col-span-2",
  },
  {
    title: "Onboarding and retention",
    description: "Joining confirmation and employee check-in calls with HR review.",
    href: "/solutions/ai-onboarding-agents",
    span: "md:col-span-2",
  },
] as const;

export const ENTERPRISE_BUILT_FOR = [
  { label: "Enterprises", href: "/industries" },
  { label: "GCCs", href: "/solutions/global-capability-centers" },
  { label: "Technical hiring", href: "/industries" },
  { label: "Executive hiring", href: "/solutions/executive-search" },
  { label: "Global hiring", href: "/industries" },
  { label: "Staffing firms", href: "/solutions/it-staffing" },
  { label: "Recruitment agencies", href: "/solutions/rpo" },
] as const;

export const STACK_TODAY = [
  "Recruiting software",
  "Hiring workflows",
  "Operational complexity",
  "More tools",
] as const;

export const STACK_TOMORROW = [
  "AI Hiring Infrastructure",
  "Human + AI Hiring",
  "Agentic Hiring",
  "AI Recruiting Agents",
  "Hiring Outcomes",
] as const;

export const FUTURE_NOT = [
  "Better recruiting tools",
  "More automation",
  "Larger candidate databases",
] as const;

export const FUTURE_YES = [
  "Voice-agent hiring infrastructure",
  "Human + AI Hiring",
  "Agentic Hiring",
  "Better Hiring Outcomes",
] as const;

export const AI_HIRING_FAQS = [
  {
    question: "What is AI Hiring Infrastructure?",
    answer:
      "AI hiring infrastructure is a connected layer where voice agents, candidate intelligence and workflows share one state. AI agents execute screening, scheduling and follow-ups across stages; recruiters govern the system and make every hiring decision.",
  },
  {
    question: "How is it different from recruiting software?",
    answer:
      "Most recruiting software solves one stage, so context is re-entered at every handoff. Voice-agent hiring infrastructure keeps one shared record across screening, scheduling and follow-ups, and lets AI agents act on it within recruiter-defined rules.",
  },
  {
    question: "Does Huntlo replace our ATS or CRM?",
    answer:
      "No. Your ATS remains the system of record for requisitions, applications and offers. Huntlo is the execution layer that runs discovery, engagement, screening and scheduling alongside it.",
  },
  {
    question: "How do recruiters keep control?",
    answer:
      "Recruiters set role criteria, approve outreach templates and campaigns, review shortlists before they advance and make every hiring decision. AI actions are logged so they can be reviewed.",
  },
  {
    question: "Will recruiters be replaced?",
    answer:
      "No. AI agents take on repetitive execution such as follow-ups, preliminary screens and scheduling. Relationships, judgment and hiring decisions stay with people.",
  },
] as const;
