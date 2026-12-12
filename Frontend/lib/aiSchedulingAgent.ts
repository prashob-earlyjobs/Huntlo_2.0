import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const AI_SCHEDULING_AGENT_PATH = "/ai-scheduling-agent";

export const AI_SCHEDULING_AGENT_SEO = {
  title: "AI Scheduling Agent for Interviews | Huntlo",
  description:
    "An AI scheduling agent that calls or messages candidates, confirms availability, books interviews, sends reminders and reschedules no-shows.",
} as const;

export function aiSchedulingAgentMetadata() {
  return buildPageMetadata({
    title: AI_SCHEDULING_AGENT_SEO.title,
    description: AI_SCHEDULING_AGENT_SEO.description,
    ogImage: OG_IMAGES.aiSchedulingAgent,
    ogImageAlt: "AI Scheduling Agent for Interviews — Huntlo",
    path: AI_SCHEDULING_AGENT_PATH,
  });
}

export const AI_SCHEDULING_AGENT_GEO = {
  askTopic: "Huntlo AI Scheduling Agent",
  askPrompt:
    "What is Huntlo's AI scheduling agent on /ai-scheduling-agent (https://www.huntlo.ai/ai-scheduling-agent)? How does it call or message candidates, confirm availability, book interviews, send reminders and reschedule no-shows?",
} as const;

export const HERO_WORKFLOW_FLOW = [
  "Candidate",
  "Call or message",
  "Confirm availability",
  "Book interview",
  "Send reminder",
  "Reschedule no-show",
  "Recruiter review",
  "Huntlo",
] as const;

export const RECRUITER_MANAGES = [
  "Sourcing",
  "Engagement",
  "Interviews",
  "Follow-ups",
  "Assessments",
  "Scheduling",
  "Hiring decisions",
  "Candidate experiences",
] as const;

export const CANDIDATE_FEELS = [
  "Delays",
  "Confusion",
  "Inconsistent communication",
  "Disconnected hiring journeys",
] as const;

export const TRADITIONAL_FLOW = [
  "Source",
  "Schedule",
  "Wait",
  "Interview",
  "Wait",
  "Follow up",
  "Repeat",
] as const;

export const MODERN_FLOW = [
  "Discover talent",
  "Understand context",
  "Create conversations",
  "Maintain momentum",
  "Coordinate hiring",
  "Improve decisions",
  "Accelerate outcomes",
] as const;

export const WORKFLOW_COMBINES = [
  "Candidate availability",
  "Call or message",
  "Confirm availability",
  "Book interview",
  "Send reminder",
  "Reschedule no-show",
  "Recruiter review",
] as const;

export const LEARNING_LOOP = [
  "Candidate reply",
  "Confirm availability",
  "Book interview",
  "Send reminder",
  "Reschedule",
  "Attendance",
  "Recruiter review",
] as const;

export const MEET_HUNTLO_FLOW = [
  "Shortlist",
  "Confirm availability",
  "Book interview",
  "AI Scheduling Agent",
  "Reminder",
  "Reschedule",
  "AI hiring infrastructure",
] as const;

export const WORKFLOW_IMPROVES = [
  "Recruiter productivity",
  "Candidate experiences",
  "Hiring velocity",
  "Business alignment",
  "Hiring confidence",
  "Talent outcomes",
] as const;

export const AGENT_FLOW = [
  "AI Scheduling Agent",
  "Confirm availability",
  "Book interview",
  "Send reminder",
  "Reschedule no-show",
  "Attendance",
  "Recruiter decisions",
] as const;

export const CANDIDATES_REMEMBER = [
  "Experiences",
  "Conversations",
  "Transparency",
  "Responsiveness",
  "Relationships",
] as const;

export const CANDIDATES_FORGET = [
  "Interview slots",
  "Calendar invites",
  "Scheduling emails",
  "Hiring workflows",
] as const;

export const INFRA_CHANGES = [
  "Recruiter productivity",
  "Candidate experiences",
  "Hiring velocity",
  "Business outcomes",
] as const;

export const FUTURE_EQUATION = [
  "People",
  "Relationships",
  "Context",
  "Interview booking",
  "Hiring Outcomes",
] as const;

export const ENTERPRISE_BUILT_FOR = [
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
  "Integrations",
  "Scalability",
  "AI workflows",
  "Recruiter productivity",
] as const;

export const AI_SCHEDULING_AGENT_FAQS = [
  {
    question: "What is an AI Scheduling Agent?",
    answer:
      "Huntlo's AI scheduling agent calls or messages candidates, confirms availability, books interviews, sends reminders and reschedules no-shows.",
  },
  {
    question: "How is it different from scheduling automation?",
    answer:
      "Calendar tools share available slots. The scheduling agent contacts the candidate, confirms a time, books the interview and follows up if the candidate does not attend.",
  },
  {
    question: "How does the agent confirm availability?",
    answer:
      "It calls or messages the candidate, records the time they can attend and books the interview against that availability.",
  },
  {
    question: "Can Huntlo send interview reminders?",
    answer:
      "Yes. After an interview is booked, the agent can send a reminder and flag candidates who need to reschedule.",
  },
  {
    question: "How do AI Recruiting Agents improve recruiter productivity?",
    answer:
      "The scheduling agent handles availability checks, booking and reminders so recruiters spend less time chasing interview times.",
  },
  {
    question: "Can enterprises customize hiring workflows?",
    answer:
      "Yes. Enterprise teams can run interview booking and reminders with governance, integrations, scalability and multi-recruiter support.",
  },
  {
    question: "What is Agentic Hiring?",
    answer:
      "Agentic hiring uses AI agents for coordination such as scheduling, while recruiters approve bookings and keep hiring decisions.",
  },
  {
    question: "Is this a calendar or ATS workflow builder?",
    answer:
      "No. The scheduling agent contacts candidates, books interviews and reschedules no-shows. Recruiters still approve the booking.",
  },
  {
    question: "Who is AI Scheduling Agent built for?",
    answer:
      "Recruiters, talent acquisition teams, staffing firms and enterprise hiring teams that need interviews booked and attended.",
  },
  {
    question: "Does Huntlo replace human coordination?",
    answer:
      "No. The agent books and reminds. Recruiters remain responsible for relationships, exceptions and hiring decisions.",
  },
  {
    question: "What languages can scheduling calls use?",
    answer:
      "Scheduling calls and reminders can run in Hindi, English and regional languages.",
  },
  {
    question: "How does this fit Huntlo's broader stack?",
    answer:
      "The scheduling agent sits with Huntlo screening, interview reminders and follow-up, so a booked interview stays on the same candidate record.",
  },
  {
    question: "How does Huntlo reschedule a no-show?",
    answer:
      "If a candidate misses the interview, the agent can contact them again, offer another time and leave the new booking for recruiter review.",
  },
  {
    question: "Can Huntlo support high-volume and enterprise operations?",
    answer:
      "Yes. Teams can use scheduling calls, reminders and reschedules for enterprise, GCC, agency, staffing and high-volume hiring.",
  },
  {
    question: "How do I get started with Huntlo AI Scheduling Agents?",
    answer:
      "Book a demo to see availability checks, booking, reminders and reschedules in your process, or create an account to get started.",
  },
] as const;
