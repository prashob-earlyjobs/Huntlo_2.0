import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const FOLLOW_UP_AUTOMATION_PATH = "/follow-up-automation";

export const FOLLOW_UP_AUTOMATION_SEO = {
  title: "Candidate Follow-Up Automation with AI Calls | Huntlo",
  description:
    "Automate candidate follow-ups with AI voice calls, WhatsApp and email so no applicant goes quiet between screening, interview and joining.",
} as const;

export function followUpAutomationMetadata() {
  return buildPageMetadata({
    title: FOLLOW_UP_AUTOMATION_SEO.title,
    description: FOLLOW_UP_AUTOMATION_SEO.description,
    ogImage: OG_IMAGES.followUpAutomation,
    ogImageAlt: "Candidate Follow-Up Automation with AI Calls — Huntlo",
    path: FOLLOW_UP_AUTOMATION_PATH,
  });
}

export const FOLLOW_UP_AUTOMATION_GEO = {
  askTopic: "Huntlo candidate follow-up automation with AI calls",
  askPrompt:
    "What is Huntlo candidate follow-up automation on /follow-up-automation (https://www.huntlo.ai/follow-up-automation)? How do AI voice calls, WhatsApp and email keep applicants moving between screening, interview and joining?",
} as const;

export const HERO_MOMENTUM_FLOW = [
  "Candidate",
  "Voice call",
  "WhatsApp follow-up",
  "Email follow-up",
  "Interest check",
  "Next stage",
  "Recruiter review",
  "Huntlo",
] as const;

export const TRADITIONAL_FLOW = [
  "Candidate found",
  "Message sent",
  "Waiting",
  "Follow up",
  "Waiting again",
  "Interview scheduled",
  "Waiting again",
  "Repeat",
] as const;

export const MODERN_FLOW = [
  "Discovery",
  "Conversations",
  "Hiring Readiness",
  "Scheduling",
  "Interviews",
  "Hiring Decisions",
  "Offers",
  "Hiring Outcomes",
] as const;

export const MOMENTUM_STRUGGLES = [
  "Delayed responses",
  "Missed follow-ups",
  "Fragmented communication",
  "Candidate drop-offs",
  "Interview delays",
  "Recruiter productivity",
  "Longer hiring cycles",
] as const;

export const MOMENTUM_COMBINES = [
  "Candidate reply",
  "Voice follow-up",
  "WhatsApp follow-up",
  "Email follow-up",
  "Interest check",
  "Next stage",
  "Recruiter review",
] as const;

export const CANDIDATES_REMEMBER = [
  "Responsiveness",
  "Consistency",
  "Transparency",
  "Communication",
  "Experiences",
] as const;

export const MEET_HUNTLO_FLOW = [
  "Outreach",
  "Voice follow-up",
  "WhatsApp follow-up",
  "Email follow-up",
  "AI recruiting agents",
  "Next stage",
  "AI hiring infrastructure",
] as const;

export const MOMENTUM_IMPROVES = [
  "Candidate experiences",
  "Recruiter productivity",
  "Hiring velocity",
  "Candidate engagement",
  "Business outcomes",
  "Talent relationships",
] as const;

export const AGENT_FLOW = [
  "AI Engagement Agent",
  "Voice follow-up",
  "WhatsApp follow-up",
  "Email follow-up",
  "Interest check",
  "Next stage",
  "Recruiter review",
] as const;

export const INFRA_CHANGES = [
  "Hiring velocity",
  "Recruiter productivity",
  "Candidate experiences",
  "Business outcomes",
] as const;

export const FUTURE_EQUATION = [
  "People",
  "Relationships",
  "Context",
  "Experiences",
  "Hiring Velocity",
  "Hiring Outcomes",
] as const;

export const STRATEGIC_STACK = [
  "AI hiring infrastructure",
  "Candidate outreach",
  "Voice follow-up",
  "WhatsApp follow-up",
  "Email follow-up",
  "Interest check",
  "Interview reminder",
  "Next stage",
  "Recruiter review",
  "Huntlo",
] as const;

export const ENTERPRISE_BUILT_FOR = [
  { label: "AI Engagement", href: "/platform/ai-engagement" },
  { label: "Enterprise hiring", href: "/solutions/enterprise-hiring" },
  { label: "GCC hiring", href: "/solutions/global-capability-centers" },
  { label: "Technical hiring", href: "/solutions/startups" },
  { label: "Executive hiring", href: "/solutions/executive-search" },
  { label: "Staffing firms", href: "/solutions/staffing-agencies" },
  { label: "Recruitment agencies", href: "/solutions/recruitment-firms" },
  { label: "High-volume hiring", href: "/industries" },
] as const;

export const ENTERPRISE_SUPPORTS = [
  "Enterprise governance",
  "Scalability",
  "Integrations",
  "Compliance",
  "Recruiter productivity",
  "Voice follow-up",
] as const;

export const FOLLOW_UP_AUTOMATION_FAQS = [
  {
    question: "What is AI follow-up automation with voice calls?",
    answer:
      "Huntlo sends automated AI voice calls, WhatsApp and email follow-ups that keep candidates moving and reduce drop-offs between stages.",
  },
  {
    question: "Which channels can follow-ups use?",
    answer:
      "Follow-ups can go by AI voice call, WhatsApp or email, depending on how the candidate should be reached next.",
  },
  {
    question: "Can Huntlo automate candidate engagement?",
    answer:
      "Yes. Automated follow-ups check interest and confirm the next step. Recruiters remain responsible for relationships and decisions.",
  },
  {
    question: "How does Huntlo keep candidates moving between stages?",
    answer:
      "Timed voice, WhatsApp and email follow-ups re-check interest, confirm callbacks and move candidates toward the next hiring step.",
  },
  {
    question: "Can enterprises customize workflows?",
    answer:
      "Yes. Enterprise teams can run follow-up calls and messages with governance, integrations, scalability and multi-recruiter support.",
  },
  {
    question: "How do AI Recruiting Agents handle follow-up?",
    answer:
      "Engagement agents place the follow-up call or message and record the response. Recruiters remain accountable for judgment and relationships.",
  },
  {
    question: "What languages can follow-up calls use?",
    answer:
      "Voice follow-ups can run in Hindi, English and regional languages.",
  },
  {
    question: "How does Huntlo reduce candidate drop-offs?",
    answer:
      "Follow-up calls and messages reach candidates who have gone quiet, confirm whether they are still interested and flag replies for the recruiter.",
  },
  {
    question: "Who is AI follow-up automation built for?",
    answer:
      "Enterprise hiring teams, GCC teams, technical recruiters, staffing firms, recruitment agencies and high-volume teams that need candidates to stay in process.",
  },
  {
    question: "Does Huntlo replace human follow-up?",
    answer:
      "No. AI places routine follow-ups. People remain responsible for relationships, judgment and hiring decisions.",
  },
  {
    question: "How does this fit Huntlo's broader positioning?",
    answer:
      "Follow-up automation sits with Huntlo outreach, screening and scheduling, so a candidate reply stays on the same candidate record.",
  },
  {
    question: "Will recruiters still manage engagement manually?",
    answer:
      "Recruiters stay accountable for relationships and decisions. Agents handle routine follow-up calls and messages between stages.",
  },
  {
    question: "How does follow-up connect to interview scheduling?",
    answer:
      "A follow-up can confirm interest or a callback, then interview scheduling can book the next conversation from the same record.",
  },
  {
    question: "Can Huntlo support high-volume hiring operations?",
    answer:
      "Yes. Teams can use voice, WhatsApp and email follow-ups for enterprise, GCC, staffing, agency and high-volume hiring.",
  },
  {
    question: "How do I get started with Huntlo follow-up automation?",
    answer:
      "Book a demo to see voice, WhatsApp and email follow-ups in your process, or create an account to get started.",
  },
] as const;
