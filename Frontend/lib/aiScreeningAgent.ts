import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const AI_SCREENING_AGENT_PATH = "/ai-screening-agent";

export const AI_SCREENING_AGENT_SEO = {
  title: "AI Screening Agent: Voice Interviews at Scale | Huntlo",
  description:
    "Huntlo's AI screening agent runs voice interviews with every applicant, asks role-specific questions, scores answers and flags who to advance.",
} as const;

export function aiScreeningAgentMetadata() {
  return buildPageMetadata({
    title: AI_SCREENING_AGENT_SEO.title,
    description: AI_SCREENING_AGENT_SEO.description,
    ogImage: OG_IMAGES.aiScreeningAgent,
    ogImageAlt: "AI Screening Agent: Voice Interviews at Scale — Huntlo",
    path: AI_SCREENING_AGENT_PATH,
  });
}

export const AI_SCREENING_AGENT_GEO = {
  askTopic: "Huntlo AI Screening Agent voice interviews",
  askPrompt:
    "What is Huntlo's AI screening agent on /ai-screening-agent (https://www.huntlo.ai/ai-screening-agent)? How does it run voice interviews with every applicant, ask role-specific questions, score answers and flag who to advance?",
} as const;

export const HERO_DECISION_FLOW = [
  "Applicant",
  "Phone screen",
  "Role questions",
  "Availability and pay",
  "Score",
  "Transcript",
  "Recruiter shortlist",
  "Huntlo",
] as const;

export const EVALUATE_DIMENSIONS = [
  "People",
  "Context",
  "Communication",
  "Experiences",
  "Business priorities",
  "Hiring intent",
  "Talent alignment",
] as const;

export const TRADITIONAL_SCREENING = [
  "Applications",
  "Resumes",
  "Keywords",
  "Assessments",
  "Interviews",
  "Hire",
] as const;

export const MODERN_HIRING = [
  "Phone screen",
  "Role questions",
  "Availability check",
  "Pay expectation",
  "Transcript",
  "Score",
  "Recruiter review",
] as const;

export const DECISION_COMBINES = [
  "Role criteria",
  "Phone screen answers",
  "Availability",
  "Pay expectation",
  "Transcript",
  "Score",
  "Recruiter decision",
] as const;

export const LEARNING_LOOP = [
  "Applicant",
  "Phone screen",
  "Role questions",
  "Transcript",
  "Score",
  "Shortlist",
  "Recruiter review",
] as const;

export const MEET_HUNTLO_FLOW = [
  "AI Screening Agent",
  "Phone screen",
  "Role criteria",
  "Transcript",
  "Score",
  "Recruiter shortlist",
  "Interview scheduling",
  "AI hiring infrastructure",
] as const;

export const DECISION_IMPROVES = [
  "Recruiter productivity",
  "Hiring confidence",
  "Candidate experiences",
  "Hiring velocity",
  "Business alignment",
  "Talent relationships",
] as const;

export const AGENT_FLOW = [
  "AI Screening Agent",
  "Phone screen",
  "Role criteria",
  "Transcript",
  "Score",
  "Shortlist",
  "Recruiter decisions",
] as const;

export const INFRA_CHANGES = [
  "Hiring outcomes",
  "Recruiter productivity",
  "Candidate experiences",
  "Hiring confidence",
] as const;

export const FUTURE_EQUATION = [
  "People",
  "Relationships",
  "Context",
  "Business Priorities",
  "Phone screen",
  "Hiring Outcomes",
] as const;

export const ENTERPRISE_BUILT_FOR = [
  { label: "AI Candidate Screening", href: "/screening" },
  { label: "Enterprise hiring", href: "/solutions/enterprise-hiring" },
  { label: "GCC hiring", href: "/solutions/global-capability-centers" },
  { label: "Technical hiring", href: "/solutions/startups" },
  { label: "Executive hiring", href: "/solutions/executive-search" },
  { label: "Recruitment agencies", href: "/solutions/recruitment-firms" },
  { label: "Staffing firms", href: "/solutions/staffing-agencies" },
  { label: "Global hiring", href: "/industries" },
] as const;

export const ENTERPRISE_SUPPORTS = [
  "Enterprise governance",
  "Compliance",
  "Scalability",
  "Integrations",
  "Recruiter productivity",
  "AI workflows",
] as const;

export const AI_SCREENING_AGENT_FAQS = [
  {
    question: "What is an AI Screening Agent?",
    answer:
      "Huntlo's AI screening agent runs phone screens, asks role-specific questions, scores applicants against role criteria and hands recruiters a transcript-backed shortlist.",
  },
  {
    question: "How is it different from candidate screening software?",
    answer:
      "Resume and keyword screening ranks applications. The AI screening agent calls applicants, checks availability and pay, and gives recruiters the transcript and score before anyone advances.",
  },
  {
    question: "What does the phone screen cover?",
    answer:
      "The agent asks role-specific questions, checks availability and pay expectations, and records the conversation as a transcript recruiters can review.",
  },
  {
    question: "How does Huntlo score applicants?",
    answer:
      "Answers are scored against the role criteria recruiters set. Recruiters review the transcript and score, then decide who moves forward.",
  },
  {
    question: "Can enterprises customize hiring workflows?",
    answer:
      "Yes. Enterprise teams can run phone screens with governance, integrations, scalability and multi-recruiter review.",
  },
  {
    question: "How do AI Recruiting Agents improve recruiter productivity?",
    answer:
      "The screening agent handles the first phone screen so recruiters spend time reviewing transcripts and shortlists rather than placing every screening call.",
  },
  {
    question: "Can Huntlo support technical hiring?",
    answer:
      "Yes. Recruiters set the role criteria, and the agent asks those questions on the phone screen before a recruiter reviews the result.",
  },
  {
    question: "Is this an ATS scorecard or resume ranking product?",
    answer:
      "No. The screening agent runs phone screens and returns transcripts and scores. Recruiters still decide who advances.",
  },
  {
    question: "What languages can the phone screen use?",
    answer:
      "Calls can run in Hindi, English and regional languages, with transcripts for recruiter review.",
  },
  {
    question: "Who is AI Screening Agent built for?",
    answer:
      "Recruiters, hiring managers, talent acquisition teams, staffing firms and high-volume hiring teams that need phone screens with transcripts.",
  },
  {
    question: "Does Huntlo replace recruiter or hiring manager judgment?",
    answer:
      "No. The agent runs the phone screen. Recruiters review transcripts, edit scores and approve every shortlist.",
  },
  {
    question: "How does this fit Huntlo's broader stack?",
    answer:
      "The screening agent sits with Huntlo voice screening, scheduling and follow-up, so a shortlist can move to the next hiring step with the transcript attached.",
  },
  {
    question: "Can Huntlo support executive and GCC hiring?",
    answer:
      "Yes. Teams can use phone screens for enterprise, GCC, technical, agency, staffing and high-volume hiring, with recruiters approving who advances.",
  },
  {
    question: "How does Huntlo connect screening to interviews?",
    answer:
      "After recruiters approve a shortlist, interview scheduling can continue from the same candidate record and transcript.",
  },
  {
    question: "How do I get started with Huntlo AI Screening Agents?",
    answer:
      "Book a demo to see the phone screen, transcript and shortlist in your process, or create an account to get started.",
  },
] as const;
