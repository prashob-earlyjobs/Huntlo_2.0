import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const AI_INTERVIEW_AGENT_PATH = "/ai-interview-agent";

export const AI_INTERVIEW_AGENT_SEO = {
  title: "AI Interview Agent for First-Round Voice Interviews | Huntlo",
  description:
    "Run first-round interviews with an AI voice agent that asks structured questions, follows up naturally and delivers scores and transcripts to recruiters.",
} as const;

export function aiInterviewAgentMetadata() {
  return buildPageMetadata({
    title: AI_INTERVIEW_AGENT_SEO.title,
    description: AI_INTERVIEW_AGENT_SEO.description,
    ogImage: OG_IMAGES.aiInterviewAgent,
    ogImageAlt: "AI Interview Agent for First-Round Voice Interviews — Huntlo",
    path: AI_INTERVIEW_AGENT_PATH,
  });
}

export const AI_INTERVIEW_AGENT_GEO = {
  askTopic: "Huntlo AI Interview Agent first-round voice interviews",
  askPrompt:
    "What is Huntlo's AI interview agent on /ai-interview-agent (https://www.huntlo.ai/ai-interview-agent)? How does it run first-round voice interviews with structured questions, natural follow-ups, scores and transcripts for recruiters?",
} as const;

export const HERO_INTERVIEW_FLOW = [
  "Candidate",
  "First-round voice interview",
  "Structured questions",
  "Natural follow-ups",
  "Score + transcript",
  "Recruiter review",
  "Advance or reject",
  "Huntlo",
] as const;

export const EVALUATE_DIMENSIONS = [
  "Technical capabilities",
  "Communication skills",
  "Business alignment",
  "Problem-solving abilities",
  "Candidate intent",
  "Hiring readiness",
  "Cultural alignment",
  "Leadership potential",
] as const;

export const TRADITIONAL_HIRING = [
  "Interview scheduled",
  "Interview conducted",
  "Scorecard submitted",
  "Candidate evaluated",
  "Hiring decision",
] as const;

export const MODERN_HIRING = [
  "Candidate",
  "Schedule interview",
  "Voice reminder",
  "Confirmation",
  "Interview",
  "Feedback",
  "Recruiter review",
] as const;

export const CONVERSATION_COMBINES = [
  "Candidate availability",
  "Schedule interview",
  "Voice reminder",
  "Confirmation",
  "Reschedule",
  "Feedback",
  "Recruiter review",
] as const;

export const LEARNING_LOOP = [
  "Candidate reply",
  "Schedule interview",
  "Voice reminder",
  "Confirmation",
  "Feedback",
  "Next step",
  "Recruiter review",
] as const;

export const MEET_HUNTLO_FLOW = [
  "Shortlist",
  "Schedule interview",
  "Voice reminder",
  "AI Interview Agent",
  "Feedback",
  "Recruiter review",
  "Next step",
  "AI hiring infrastructure",
] as const;

export const CONVERSATION_IMPROVES = [
  "Hiring confidence",
  "Recruiter productivity",
  "Business alignment",
  "Hiring outcomes",
  "Candidate experiences",
  "Hiring velocity",
] as const;

export const AGENT_FLOW = [
  "AI Interview Agent",
  "Schedule interview",
  "Voice reminder",
  "Confirmation",
  "Feedback",
  "Next step",
  "Recruiter decisions",
] as const;

export const CANDIDATES_REMEMBER = [
  "Conversations",
  "Experiences",
  "Transparency",
  "Responsiveness",
  "Relationships",
] as const;

export const CANDIDATES_FORGET = [
  "Scorecards",
  "Interview workflows",
  "ATS processes",
  "Scheduling tools",
] as const;

export const INFRA_CHANGES = [
  "Hiring outcomes",
  "Recruiter productivity",
  "Candidate experiences",
  "Business alignment",
] as const;

export const FUTURE_EQUATION = [
  "People",
  "Relationships",
  "Context",
  "Voice reminders",
  "Business Outcomes",
] as const;

export const ENTERPRISE_BUILT_FOR = [
  { label: "Enterprise hiring", href: "/solutions/enterprise-hiring" },
  { label: "GCC hiring", href: "/solutions/global-capability-centers" },
  { label: "Executive hiring", href: "/solutions/executive-search" },
  { label: "Technical hiring", href: "/solutions/startups" },
  { label: "Recruitment agencies", href: "/solutions/recruitment-firms" },
  { label: "Staffing firms", href: "/solutions/staffing-agencies" },
  { label: "Global hiring", href: "/industries" },
] as const;

export const ENTERPRISE_SUPPORTS = [
  "Enterprise governance",
  "Compliance",
  "Integrations",
  "Scalability",
  "Recruiter productivity",
  "AI workflows",
] as const;

export const AI_INTERVIEW_AGENT_FAQS = [
  {
    question: "What is an AI Interview Agent?",
    answer:
      "Huntlo's AI interview agent schedules interviews, sends voice reminders and collects feedback so recruiters stop chasing candidates.",
  },
  {
    question: "How is it different from interview management software?",
    answer:
      "Interview management software often tracks slots and scorecards. The AI interview agent calls or messages candidates to book the interview, remind them and collect the next step for recruiter review.",
  },
  {
    question: "What does the AI interview agent do before the interview?",
    answer:
      "It confirms a time with the candidate, sends a voice reminder and flags reschedules so recruiters can follow up when a candidate cannot attend.",
  },
  {
    question: "How does Huntlo collect interview feedback?",
    answer:
      "After the interview, the agent can collect feedback and keep it with the candidate record for the recruiter to review.",
  },
  {
    question: "Can enterprises customize interview workflows?",
    answer:
      "Yes. Enterprise teams can run interview scheduling and reminders with governance, integrations, scalability and multi-recruiter support.",
  },
  {
    question: "How do AI Interview Agents improve candidate experiences?",
    answer:
      "Candidates get a clear time, a reminder and a way to reschedule, instead of waiting for recruiters to chase them by email or phone.",
  },
  {
    question: "Can Huntlo support technical hiring?",
    answer:
      "Yes. Technical hiring teams can use the agent to schedule interviews, send reminders and collect feedback while recruiters keep the hiring decision.",
  },
  {
    question: "Is this an AI interviewer avatar or interview bot?",
    answer:
      "No. This agent handles scheduling, voice reminders and feedback collection. Recruiters and hiring managers still run the interview and make the decision.",
  },
  {
    question: "Who is AI Interview Agent built for?",
    answer:
      "Recruiters, hiring managers, talent acquisition teams, staffing firms and enterprise hiring teams that need interviews booked and attended.",
  },
  {
    question: "Does Huntlo replace human interviews?",
    answer:
      "No. The agent schedules, reminds and collects feedback. People remain responsible for the interview, relationships and the hiring decision.",
  },
  {
    question: "What languages can reminders use?",
    answer:
      "Voice reminders can run in Hindi, English and regional languages, and recruiters can review the outcome.",
  },
  {
    question: "How does this fit Huntlo's broader stack?",
    answer:
      "The interview agent sits with Huntlo screening, scheduling and follow-up, so a booked interview can continue from the same candidate record.",
  },
  {
    question: "Can Huntlo support executive and GCC hiring?",
    answer:
      "Yes. Teams can use interview scheduling, reminders and feedback collection for enterprise, GCC, executive, agency and staffing hiring.",
  },
  {
    question: "How does Huntlo handle a missed interview?",
    answer:
      "The agent can flag a missed interview and help reschedule, while the recruiter decides the next step.",
  },
  {
    question: "How do I get started with Huntlo AI Interview Agents?",
    answer:
      "Book a demo to see interview scheduling, voice reminders and feedback in your process, or create an account to get started.",
  },
] as const;
