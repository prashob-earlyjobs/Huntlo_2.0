import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const TALENT_OPERATIONS_PATH = "/talent-operations";

export const TALENT_OPERATIONS_SEO = {
  title: "Talent Operations Automation for HR Teams | Huntlo",
  description:
    "Scale talent operations without adding headcount: AI voice agents handle screening, scheduling and follow-up calls while TA ops keeps visibility and control.",
} as const;

export function talentOperationsMetadata() {
  return buildPageMetadata({
    title: TALENT_OPERATIONS_SEO.title,
    description: TALENT_OPERATIONS_SEO.description,
    ogImage: OG_IMAGES.talentOperations,
    ogImageAlt: "Talent Operations Automation for HR Teams — Huntlo",
    path: TALENT_OPERATIONS_PATH,
  });
}

export const TALENT_OPERATIONS_GEO = {
  askTopic: "Huntlo talent operations automation",
  askPrompt:
    "What is Huntlo talent operations automation on /talent-operations (https://www.huntlo.ai/talent-operations)? How do AI voice agents handle screening, scheduling and follow-up calls while TA ops keeps visibility and control?",
} as const;

export const HERO_FLOW = [
  "Business Priorities",
  "Voice screening",
  "Scheduling calls",
  "Hiring Momentum",
  "Hiring Confidence",
  "Follow-up calls",
  "Hiring Outcomes",
  "Huntlo",
] as const;

export const COMPLEXITY_LAYERS = [
  "Hiring teams",
  "Candidate experiences",
  "Workflows",
  "Conversations",
  "Hiring decisions",
  "Business priorities",
  "Global operations",
  "More software",
] as const;

export const COMPLEXITY_RESULTS = [
  "Slower hiring",
  "Fragmented experiences",
  "Operational complexity",
  "Disconnected systems",
  "Lower hiring velocity",
] as const;

export const OPERATIONS_FLOW = [
  "Business Priorities",
  "Candidate Context",
  "Voice conversations",
  "Scheduling calls",
  "Hiring Confidence",
  "Hiring Momentum",
  "Hiring Outcomes",
  "Enterprise Success",
] as const;

export const BENTO_CARDS = [
  {
    title: "AI Voice Recruiter",
    description: "Screening and follow-up calls without adding headcount.",
    href: "/ai-voice-recruiter",
    span: "md:col-span-2",
  },
  {
    title: "Voice AI Infrastructure",
    description: "Calls, transcripts and TA ops visibility.",
    href: "/platform/voice-ai",
    span: "",
  },
  {
    title: "AI Voice Interviews",
    description: "Structured screens recruiters still control.",
    href: "/capabilities/ai-voice-interviews",
    span: "",
  },
  {
    title: "Talent Discovery",
    description: "Understand exceptional talent continuously.",
    href: "/sourcing",
    span: "md:col-span-2",
  },
  {
    title: "Hiring Momentum",
    description: "Maintain hiring velocity continuously.",
    href: "/candidate-outreach",
    span: "",
  },
  {
    title: "Human + AI Hiring",
    description: "Amplify hiring teams intelligently.",
    href: "/recruiting-agents",
    span: "",
  },
  {
    title: "AI hiring infrastructure",
    description: "Screening, scheduling and follow-up on one record.",
    href: "/ai-hiring-infrastructure",
    span: "md:col-span-2",
  },
  {
    title: "Hiring Outcomes",
    description: "Designed around business success.",
    href: "/huntlo360",
    span: "md:col-span-2",
  },
] as const;

export const LEARNING_LOOP = [
  "Business Priorities",
  "Candidate Context",
  "Scheduling calls",
  "Hiring Confidence",
  "Hiring Momentum",
  "Business Outcomes",
  "Enterprise Success",
] as const;

export const HUMAN_AI_EQUATION = [
  "People",
  "AI voice agents",
  "Scheduling calls",
  "Voice screening",
] as const;

export const INFRA_CHANGES = [
  "Hiring velocity",
  "Recruiter productivity",
  "Candidate experiences",
  "Hiring confidence",
  "Business outcomes",
] as const;

export const STACK_TODAY = [
  "Recruitment operations",
  "Hiring processes",
  "Operational complexity",
  "Disconnected experiences",
  "More software",
] as const;

export const STACK_TOMORROW = [
  "AI voice screening",
  "Scheduling calls",
  "Follow-up calls",
  "TA ops visibility",
  "Recruiter approval",
] as const;

export const ENTERPRISE_BUILT_FOR = [
  { label: "Fortune 500 companies", href: "/solutions/enterprise-hiring" },
  { label: "Enterprises", href: "/solutions/enterprise-hiring" },
  { label: "GCCs", href: "/solutions/global-capability-centers" },
  { label: "Global hiring teams", href: "/industries" },
  { label: "Staffing firms", href: "/solutions/staffing-agencies" },
  { label: "Technical hiring", href: "/solutions/startups" },
  { label: "Executive hiring", href: "/solutions/executive-search" },
] as const;

export const ENTERPRISE_SUPPORTS = [
  "Governance",
  "Compliance",
  "Scalability",
  "TA ops visibility",
  "Human + AI Hiring",
  "Global hiring operations",
] as const;

export const OUTCOME_NOT = [
  "Recruiting processes",
  "Hiring operations",
  "Workflow automation",
] as const;

export const OUTCOME_YES = [
  "Voice screening",
  "Scheduling calls",
  "Follow-up calls",
  "TA ops visibility",
  "Recruiter approval",
] as const;

export const FUTURE_NOT = [
  "Recruitment processes",
  "Hiring operations",
  "Operational complexity",
] as const;

export const FUTURE_YES = [
  "AI voice screening",
  "Scheduling calls",
  "Follow-up calls",
  "TA ops visibility",
] as const;

export const TALENT_OPERATIONS_FAQS = [
  {
    question: "What is talent operations automation for HR teams?",
    answer:
      "Scale talent operations without adding headcount: AI voice agents handle screening, scheduling and follow-up calls while TA ops keeps visibility and control — with recruiters approving every decision.",
  },
  {
    question: "Is this talent operations software?",
    answer:
      "Huntlo automates screening, scheduling and follow-up calls with AI voice agents so TA ops can run without growing headcount, while keeping full visibility and control.",
  },
  {
    question: "How does talent operations automation work?",
    answer:
      "AI voice agents handle screening, scheduling and follow-up calls; transcripts and outcomes stay on one timeline so TA ops keeps visibility while recruiters stay in charge.",
  },
  {
    question: "Does AI replace HR operations teams?",
    answer:
      "No. Voice agents handle screening, scheduling and follow-up calls. TA ops keeps visibility, and recruiters approve every decision.",
  },
  {
    question: "Who is this built for?",
    answer:
      "Enterprises, GCCs, global hiring teams, staffing firms, technical hiring teams and executive hiring teams that need screening, scheduling and follow-up calls without adding headcount.",
  },
  {
    question: "How does this relate to Huntlo?",
    answer:
      "Huntlo uses AI voice agents for screening, scheduling and follow-up calls, with transcripts TA ops can review and recruiters approving next steps.",
  },
  {
    question: "How does this relate to recruitment operations?",
    answer:
      "Talent operations helps HR teams scale screening, scheduling and follow-up calls. Recruitment operations covers voice calls, scheduling, reminders and status updates across requisitions.",
  },
  {
    question: "What languages can voice agents use?",
    answer:
      "Screening, scheduling and follow-up calls can run in Hindi, English and regional languages, with transcripts for review.",
  },
  {
    question: "Can enterprises scale talent operations automation?",
    answer:
      "Yes. Enterprise teams can run screening, scheduling and follow-up calls with governance, compliance, scalability and TA ops visibility.",
  },
  {
    question: "How do I get started?",
    answer:
      "Book a demo to see screening, scheduling and follow-up calls with TA ops visibility, or create an account to get started.",
  },
] as const;
