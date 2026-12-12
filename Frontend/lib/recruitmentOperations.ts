import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const RECRUITMENT_OPERATIONS_PATH = "/recruitment-operations";

export const RECRUITMENT_OPERATIONS_SEO = {
  title: "Recruitment Operations Automation | Huntlo",
  description:
    "Run recruitment operations on autopilot: AI voice calls, scheduling, reminders and status updates across every requisition, with reports for TA leaders.",
} as const;

export function recruitmentOperationsMetadata() {
  return buildPageMetadata({
    title: RECRUITMENT_OPERATIONS_SEO.title,
    description: RECRUITMENT_OPERATIONS_SEO.description,
    ogImage: OG_IMAGES.recruitmentOperations,
    ogImageAlt: "Recruitment Operations Automation — Huntlo",
    path: RECRUITMENT_OPERATIONS_PATH,
  });
}

export const RECRUITMENT_OPERATIONS_GEO = {
  askTopic: "Huntlo Recruitment Operations Automation",
  askPrompt:
    "What is Huntlo recruitment operations automation on /recruitment-operations (https://www.huntlo.ai/recruitment-operations)? How do AI voice calls, scheduling, reminders and status updates work across requisitions for TA leaders?",
} as const;

export const HERO_FLOW = [
  "Recruiter Productivity",
  "Voice calls",
  "Status updates",
  "Scheduling",
  "Hiring Momentum",
  "Hiring Confidence",
  "Hiring Outcomes",
  "Huntlo",
] as const;

export const MANAGE_LAYERS = [
  "Candidate sourcing",
  "Candidate engagement",
  "Hiring manager expectations",
  "Interview coordination",
  "Candidate experiences",
  "Business priorities",
  "Recruiter productivity",
  "Hiring outcomes",
] as const;

export const MANAGE_RESULTS = [
  "Fragmented workflows",
  "Lower hiring velocity",
  "Recruiter burnout",
  "Disconnected experiences",
  "Inconsistent hiring processes",
] as const;

export const EXCELLENCE_FLOW = [
  "Talent Discovery",
  "Candidate Context",
  "Hiring Intent",
  "Status updates",
  "Scheduling",
  "Hiring Confidence",
  "Hiring Outcomes",
  "Recruiting Excellence",
] as const;

export const BENTO_CARDS = [
  {
    title: "AI Voice Recruiter",
    description: "Screening, scheduling and ops calls without adding headcount.",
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
    title: "Candidate Experiences",
    description: "Create meaningful hiring journeys.",
    href: "/candidate-orchestration",
    span: "",
  },
  {
    title: "Candidate screening",
    description: "Review screened candidates before the next step.",
    href: "/talent-intelligence",
    span: "md:col-span-2",
  },
  {
    title: "Scheduling and reminders",
    description: "Book interviews and send reminders across requisitions.",
    href: "/workflow-orchestration",
    span: "",
  },
  {
    title: "Hiring Momentum",
    description: "Maintain candidate engagement continuously.",
    href: "/follow-up-automation",
    span: "",
  },
  {
    title: "Human + AI Hiring",
    description: "Built around recruiters.",
    href: "/recruiting-agents",
    span: "md:col-span-2",
  },
  {
    title: "Hiring Outcomes",
    description: "Designed around business success.",
    href: "/huntlo360",
    span: "md:col-span-2",
  },
  {
    title: "Talent Operations",
    description: "Screening, scheduling and follow-up calls for HR teams.",
    href: "/talent-operations",
    span: "md:col-span-2",
  },
] as const;

export const TRADITIONAL_OPTIMIZES = [
  "Emails sent",
  "Interviews scheduled",
  "Outreach volume",
  "Recruiter utilization",
] as const;

export const FUTURE_OPTIMIZES = [
  "Hiring confidence",
  "Candidate experiences",
  "Recruiter productivity",
  "Hiring outcomes",
  "Business alignment",
  "Talent quality",
] as const;

export const HUMAN_AI_EQUATION = [
  "Recruiters",
  "AI Recruiting Agents",
  "Scheduling",
  "Voice calls",
] as const;

export const INFRA_CHANGES = [
  "Hiring velocity",
  "Recruiter productivity",
  "Candidate experiences",
  "Hiring outcomes",
  "Business success",
] as const;

export const STACK_TODAY = [
  "Recruitment operations",
  "Hiring processes",
  "Operational complexity",
  "Disconnected systems",
  "More software",
] as const;

export const STACK_TOMORROW = [
  "AI voice calls",
  "Scheduling",
  "Reminders",
  "Status updates",
  "TA reports",
] as const;

export const ENTERPRISE_BUILT_FOR = [
  { label: "Talent acquisition teams", href: "/industries" },
  { label: "Recruiting leaders", href: "/solutions/enterprise-hiring" },
  { label: "Enterprises", href: "/solutions/enterprise-hiring" },
  { label: "GCCs", href: "/solutions/global-capability-centers" },
  { label: "Staffing firms", href: "/solutions/staffing-agencies" },
  { label: "Executive hiring teams", href: "/solutions/executive-search" },
  { label: "Global hiring teams", href: "/industries" },
] as const;

export const ENTERPRISE_SUPPORTS = [
  "Enterprise governance",
  "AI Native Hiring",
  "Compliance",
  "Scalability",
  "Scheduling",
  "Human + AI Hiring",
] as const;

export const FUTURE_NOT = [
  "Recruiting processes",
  "Recruitment operations",
  "Workflow management",
] as const;

export const FUTURE_YES = [
  "AI voice calls",
  "Scheduling and reminders",
  "Status updates",
  "Reports for TA leaders",
] as const;

export const RECRUITMENT_OPERATIONS_FAQS = [
  {
    question: "What is recruitment operations automation?",
    answer:
      "Huntlo runs recruitment operations with AI voice calls, scheduling, reminders and status updates across every requisition, with reports for TA leaders.",
  },
  {
    question: "Is this recruitment operations software?",
    answer:
      "Yes. It automates the operational work across requisitions: voice calls, interview scheduling, reminders and status updates, while recruiters keep hiring decisions.",
  },
  {
    question: "Why do recruiting teams struggle across requisitions?",
    answer:
      "Calls, scheduling, reminders and status updates get split across people and tools, so TA leaders lose a clear view of each requisition.",
  },
  {
    question: "What does recruitment operations automation cover?",
    answer:
      "AI voice calls for screening and follow-up, interview scheduling, reminders and status updates, with reports TA leaders can review.",
  },
  {
    question: "Does AI replace recruiters?",
    answer:
      "No. Agents handle calls, scheduling, reminders and status updates. Recruiters remain responsible for relationships and hiring decisions.",
  },
  {
    question: "Who is this built for?",
    answer:
      "Talent acquisition teams, recruiting leaders, enterprises, GCCs, staffing firms, executive hiring teams and global hiring teams.",
  },
  {
    question: "How does this relate to Huntlo?",
    answer:
      "Huntlo connects voice calls, scheduling, reminders and status updates so recruitment operations stay on one candidate record, with recruiter approval.",
  },
  {
    question: "How does this relate to Talent Operations?",
    answer:
      "Talent operations focuses on HR teams scaling screening, scheduling and follow-up calls. Recruitment operations focuses on calls, scheduling, reminders and status updates across requisitions.",
  },
  {
    question: "How does this relate to Agentic Hiring?",
    answer:
      "Agentic hiring uses AI agents for coordination. Recruitment operations applies that coordination to voice calls, scheduling, reminders and status updates.",
  },
  {
    question: "Can enterprises scale recruitment operations automation?",
    answer:
      "Yes. Enterprise teams can run calls, scheduling and status updates with governance, compliance, scalability and multi-recruiter review.",
  },
  {
    question: "What reports do TA leaders get?",
    answer:
      "TA leaders can review status updates and reports across requisitions after voice calls, scheduling and reminders have run.",
  },
  {
    question: "What languages can operations calls use?",
    answer:
      "AI voice calls can run in Hindi, English and regional languages, with transcripts for recruiter review.",
  },
  {
    question: "How do I get started?",
    answer:
      "Book a demo to see voice calls, scheduling, reminders and status updates across requisitions, or create an account to get started.",
  },
] as const;
