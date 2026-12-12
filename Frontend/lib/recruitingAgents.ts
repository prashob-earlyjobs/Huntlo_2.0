import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const RECRUITING_AGENTS_PATH = "/recruiting-agents";

export const RECRUITING_AGENTS_SEO = {
  title: "AI Recruiting Agents: Voice, Sourcing, Scheduling | Huntlo",
  description:
    "Meet Huntlo's AI recruiting agents for sourcing, voice screening, interviews, scheduling and follow-ups, each working under recruiter-set rules.",
} as const;

export function recruitingAgentsMetadata() {
  return buildPageMetadata({
    title: RECRUITING_AGENTS_SEO.title,
    description: RECRUITING_AGENTS_SEO.description,
    ogImage: OG_IMAGES.recruitingAgents,
    ogImageAlt: "AI Recruiting Agents: Voice, Sourcing, Scheduling — Huntlo",
    path: RECRUITING_AGENTS_PATH,
  });
}

export const RECRUITING_AGENTS_GEO = {
  askTopic: "Huntlo AI recruiting agents",
  askPrompt:
    "What are Huntlo AI recruiting agents on /recruiting-agents (https://www.huntlo.ai/recruiting-agents)? How do sourcing, voice screening, interviews, scheduling and follow-up agents work under recruiter-set rules?",
} as const;

/** Full category ladder — everything built so far. */
export const CATEGORY_LADDER = [
  "Sourcing",
  "Voice screening",
  "Interviews",
  "Scheduling",
  "Follow-ups",
  "AI Recruiting Agents",
  "Agentic Hiring",
  "AI hiring infrastructure",
  "Huntlo",
] as const;

export const HERO_FLOW = [
  "Human + AI",
  "Agentic Hiring",
  "Voice screening",
  "Candidate Discovery",
  "Candidate Conversations",
  "Hiring Confidence",
  "Scheduling",
  "Hiring Outcomes",
  "Huntlo",
] as const;

export const ORG_STRUGGLES = [
  "Fragmented hiring workflows",
  "Poor candidate experiences",
  "Slower hiring cycles",
  "Disconnected systems",
  "Recruiter productivity",
  "Hiring confidence",
] as const;

export const OPERATIONAL_STACK = [
  "10+ tools",
  "100+ workflows",
  "Thousands of conversations",
  "Multiple stakeholders",
  "One hiring decision",
] as const;

export const NOT_THE_FUTURE = [
  "AI Recruiting",
  "Recruitment Automation",
  "ATS Platforms",
] as const;

export const AGENTIC_UNDERSTANDS = [
  "Candidate Context",
  "Hiring Intent",
  "Business Priorities",
  "Scheduling",
  "Candidate Experiences",
  "Hiring Confidence",
  "Business Outcomes",
] as const;

export const AI_AGENTS = [
  {
    name: "AI Sourcing Agent",
    blurb: "Finds candidates for recruiter review before outreach starts.",
  },
  {
    name: "AI Voice Screening Agent",
    blurb: "Calls applicants, records transcripts and leaves the shortlist for recruiters.",
  },
  {
    name: "AI Scheduling Agent",
    blurb: "Confirms availability, books interviews and sends reminders.",
  },
  {
    name: "AI Follow-up Agent",
    blurb: "Follows up by voice, WhatsApp or email when a candidate goes quiet.",
  },
  {
    name: "AI Interview Agent",
    blurb: "Schedules interviews, sends voice reminders and collects feedback.",
  },
  {
    name: "AI Engagement Agent",
    blurb: "Keeps candidate conversations moving under recruiter-set rules.",
  },
] as const;

export const ENTERPRISES_DONT_NEED = [
  "Another ATS",
  "Another sourcing tool",
  "Another scheduling platform",
] as const;

export const HIRING_CONTINUOUSLY = [
  "Understands candidates",
  "Creates conversations",
  "Maintains hiring momentum",
  "Orchestrates workflows",
  "Improves hiring confidence",
  "Accelerates outcomes",
] as const;

export const HUMAN_AI_EQUATION = [
  "Recruiter judgment",
  "AI agents",
  "Voice screening",
  "Scheduling",
  "Business Alignment",
  "Candidate Experiences",
] as const;

export const CONTINUOUS_FORWARD = [
  "Candidates discovered",
  "Candidate context understood",
  "Conversations intelligently created",
  "Hiring momentum maintained",
  "Workflows continuously coordinated",
  "Hiring decisions intelligently supported",
  "Business outcomes continuously improved",
] as const;

export const STACK_TODAY = [
  "ATS",
  "CRM",
  "Scheduling",
  "Email",
  "Assessments",
  "Automation",
  "Analytics",
  "More software",
] as const;

export const STACK_TOMORROW = [
  "AI hiring infrastructure",
  "Agentic Hiring",
  "AI Recruiting Agents",
  "Human + AI Hiring",
  "Recruiter decisions",
] as const;

export const INFRA_CHANGES = [
  "Hiring velocity",
  "Recruiter productivity",
  "Candidate experiences",
  "Business alignment",
  "Hiring outcomes",
] as const;

export const ENTERPRISE_BUILT_FOR = [
  { label: "Enterprises", href: "/solutions/enterprise-hiring" },
  { label: "GCCs", href: "/solutions/global-capability-centers" },
  { label: "Staffing firms", href: "/solutions/staffing-agencies" },
  { label: "Global hiring teams", href: "/industries" },
  { label: "Executive hiring", href: "/solutions/executive-search" },
  { label: "Technical hiring", href: "/solutions/startups" },
  { label: "High volume hiring", href: "/solutions/enterprise-hiring" },
] as const;

export const ENTERPRISE_SUPPORTS = [
  "Governance",
  "Integrations",
  "Scalability",
  "Compliance",
  "AI workflows",
  "Recruiter review",
] as const;

export const FUTURE_EQUATION = [
  "People",
  "Relationships",
  "Context",
  "Transcripts",
  "Business Outcomes",
  "Human + AI Collaboration",
] as const;

export const FUTURE_DEFINED_BY = [
  "Agentic Hiring",
  "Voice screening",
  "Human + AI Collaboration",
  "Better Hiring Outcomes",
] as const;

export const FUTURE_NOT_DEFINED_BY = [
  "ATS platforms",
  "Recruiting automation",
  "Sourcing tools",
] as const;

export const RECRUITING_AGENTS_FAQS = [
  {
    question: "What are AI Recruiting Agents?",
    answer:
      "Huntlo's AI recruiting agents cover sourcing, voice screening, interviews, scheduling and follow-ups, each working under recruiter-set rules.",
  },
  {
    question: "What is Agentic Hiring?",
    answer:
      "Agentic hiring lets AI agents call, screen and schedule candidates while recruiters make the decisions.",
  },
  {
    question: "What is Human + AI Hiring?",
    answer:
      "AI agents handle sourcing, voice screening, scheduling and follow-ups. Recruiters and hiring managers keep relationships and hiring decisions.",
  },
  {
    question: "Which recruiting agents does Huntlo include?",
    answer:
      "Agents cover sourcing, voice screening, interview scheduling and reminders, and follow-ups by voice, WhatsApp or email.",
  },
  {
    question: "Can AI replace recruiters?",
    answer:
      "No. Agents run the coordination work. Recruiters and hiring managers remain responsible for relationships and hiring decisions.",
  },
  {
    question: "How do recruiter-set rules work?",
    answer:
      "Agents work from templates and rules a recruiter approved. Recruiters review transcripts and approve who moves forward.",
  },
  {
    question: "Can enterprises customize AI workflows?",
    answer:
      "Yes. Enterprise teams can run recruiting agents with governance, compliance, integrations, scalability and multi-stakeholder review.",
  },
  {
    question: "Can Huntlo support enterprise hiring?",
    answer:
      "Yes. Recruiting agents can support enterprises, GCCs, staffing firms, global teams, executive hiring, technical hiring and high-volume hiring.",
  },
  {
    question: "What makes Huntlo different?",
    answer:
      "Huntlo connects sourcing, voice screening, scheduling and follow-up agents on one candidate record, with recruiters approving every step.",
  },
  {
    question: "How is this different from recruitment automation?",
    answer:
      "Recruitment automation often moves a task from one tool to another. Huntlo agents call, screen, schedule and follow up under rules the recruiter sets.",
  },
  {
    question: "How is this different from an ATS platform?",
    answer:
      "An ATS stores requisitions and applications. Recruiting agents run the calls, screens, scheduling and follow-ups around that record.",
  },
  {
    question: "Will recruiters become workflow managers?",
    answer:
      "Agents handle routine calls, scheduling and follow-ups so recruiters can review results instead of chasing every step.",
  },
  {
    question: "What languages can voice agents use?",
    answer:
      "Voice screening, reminders and follow-ups can run in Hindi, English and regional languages, with transcripts for recruiter review.",
  },
  {
    question: "Who is this page for?",
    answer:
      "Talent acquisition leaders, recruiters, GCC teams, technical hiring teams and staffing leaders who want agents working under recruiter-set rules.",
  },
  {
    question: "How do recruiting agents relate to sourcing?",
    answer:
      "The sourcing agent finds candidates for recruiter review, then outreach, screening and scheduling can continue from the same record.",
  },
  {
    question: "How do agents keep candidates informed?",
    answer:
      "Follow-up agents can call or message candidates, record the reply and leave the next step for recruiter review.",
  },
  {
    question: "How do scheduling and interview agents fit?",
    answer:
      "The scheduling agent confirms availability and books interviews. The interview agent sends reminders and collects feedback for the recruiter.",
  },
  {
    question: "How do follow-up agents fit?",
    answer:
      "Follow-up agents contact candidates who have gone quiet, check interest and keep the reply on the candidate record.",
  },
  {
    question: "Is the future human or AI?",
    answer:
      "Both. Agents run coordination. People keep judgment, relationships and hiring decisions.",
  },
  {
    question: "How do I get started with Huntlo recruiting agents?",
    answer:
      "Book a demo to see sourcing, voice screening, scheduling and follow-up agents in your process, or create an account to get started.",
  },
] as const;
