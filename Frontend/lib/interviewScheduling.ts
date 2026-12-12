import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const INTERVIEW_SCHEDULING_PATH = "/interview-scheduling";

export const INTERVIEW_SCHEDULING_SEO = {
  title: "AI Interview Scheduling by Voice Call | Huntlo",
  description:
    "Huntlo's AI calls candidates to confirm slots, books interviews in your calendar, sends reminders and reschedules no-shows automatically.",
} as const;

export function interviewSchedulingMetadata() {
  return buildPageMetadata({
    title: INTERVIEW_SCHEDULING_SEO.title,
    description: INTERVIEW_SCHEDULING_SEO.description,
    ogImage: OG_IMAGES.interviewScheduling,
    ogImageAlt: "AI Interview Scheduling by Voice Call — Huntlo",
    path: INTERVIEW_SCHEDULING_PATH,
  });
}

export const INTERVIEW_SCHEDULING_GEO = {
  askTopic: "Huntlo AI interview scheduling by voice call",
  askPrompt:
    "What is Huntlo AI interview scheduling on /interview-scheduling (https://www.huntlo.ai/interview-scheduling)? How does Huntlo's AI call candidates to confirm slots, book interviews, send reminders and reschedule no-shows?",
} as const;

export const HERO_SCHEDULING_FLOW = [
  "Candidate",
  "Self-scheduling",
  "Voice confirmation",
  "Reminder call",
  "Interview attended",
  "Reschedule",
  "Recruiter review",
  "Huntlo",
] as const;

export const POSITIONING_JOURNEY = [
  "Self-scheduling",
  "Voice confirmation",
  "Reminder calls",
  "Attendance",
  "Reschedule",
  "AI hiring infrastructure",
] as const;

export const RECRUITER_COORDINATES = [
  "Candidate availability",
  "Hiring managers",
  "Interview panels",
  "Follow-ups",
  "Scheduling changes",
  "Communication workflows",
  "Hiring timelines",
] as const;

export const CANDIDATE_FEELS = [
  "Delays",
  "Fragmented communication",
  "Inconsistent scheduling",
  "Poor experiences",
  "Interview confusion",
] as const;

export const TEAMS_OPTIMIZE = [
  "Sourcing",
  "Engagement",
  "Screening",
  "Assessments",
  "Interviews",
] as const;

export const FRICTION_CHAIN = [
  "Candidate available?",
  "Hiring manager available?",
  "Interview slots?",
  "Follow-ups?",
  "Rescheduling?",
  "Candidate updates?",
  "Repeat",
] as const;

export const SCHEDULING_INTELLIGENCE_COMBINES = [
  "Candidate availability",
  "Self-scheduling",
  "Voice confirmation",
  "Reminder calls",
  "Reschedule",
  "Attendance",
  "Recruiter review",
] as const;

export const EARLIER_LOOP = [
  "Candidate reply",
  "Self-scheduling",
  "Voice confirmation",
  "Reminder call",
  "Interview attendance",
  "Reschedule",
  "Recruiter review",
  "Recruiter productivity",
] as const;

export const MEET_HUNTLO_FLOW = [
  "Shortlist",
  "Self-scheduling",
  "Voice confirmation",
  "Reminder call",
  "AI scheduling agent",
  "Attendance",
  "AI hiring infrastructure",
] as const;

export const SCHEDULING_IMPROVES = [
  "Recruiter productivity",
  "Candidate experiences",
  "Hiring confidence",
  "Hiring velocity",
  "Business outcomes",
] as const;

export const AGENT_FLOW = [
  "AI Scheduling Agent",
  "Candidate availability",
  "Self-scheduling",
  "Voice confirmation",
  "Reminder call",
  "Attendance",
  "Recruiter productivity",
] as const;

export const CANDIDATES_REMEMBER = [
  "Responsiveness",
  "Transparency",
  "Communication",
  "Experiences",
  "Relationships",
] as const;

export const INFRA_CHANGES = [
  "Recruiter productivity",
  "Hiring velocity",
  "Candidate experiences",
  "Business outcomes",
] as const;

export const FUTURE_EQUATION = [
  "People",
  "Context",
  "Experiences",
  "Relationships",
  "Reminders",
  "Hiring Outcomes",
] as const;

export const STRATEGIC_STACK = [
  "AI hiring infrastructure",
  "Candidate screening",
  "Self-scheduling",
  "Voice confirmation",
  "Reminder calls",
  "Interview attendance",
  "Reschedule",
  "Follow-up",
  "Recruiter review",
  "Huntlo",
] as const;

export const ENTERPRISE_BUILT_FOR = [
  { label: "Enterprise hiring", href: "/solutions/enterprise-hiring" },
  { label: "GCC hiring", href: "/solutions/global-capability-centers" },
  { label: "Technical hiring", href: "/solutions/startups" },
  { label: "Executive hiring", href: "/solutions/executive-search" },
  { label: "Staffing firms", href: "/solutions/staffing-agencies" },
  { label: "Recruitment agencies", href: "/solutions/recruitment-firms" },
  { label: "High-volume hiring", href: "/industries" },
] as const;

export const ENTERPRISE_SUPPORTS = [
  "Enterprise workflows",
  "Governance",
  "Integrations",
  "Compliance",
  "Scalability",
  "Recruiter productivity",
] as const;

export const INTERVIEW_SCHEDULING_FAQS = [
  {
    question: "What is AI interview scheduling with voice reminders?",
    answer:
      "Huntlo lets candidates self-schedule, then uses AI voice confirmation and reminder calls so interviews get booked and attended without back-and-forth.",
  },
  {
    question: "How is it different from interview scheduling software?",
    answer:
      "Calendar scheduling shares available times. Huntlo also confirms the booking by voice, sends reminder calls and helps reschedule when a candidate cannot attend.",
  },
  {
    question: "Is Huntlo like Calendly for recruiting?",
    answer:
      "No. Self-scheduling is one step. Huntlo also places voice confirmation and reminder calls, then flags reschedules for the recruiter.",
  },
  {
    question: "Can Huntlo automate candidate scheduling?",
    answer:
      "Yes. Candidates can pick a time, and voice calls confirm the booking. Recruiters stay accountable for exceptions and hiring decisions.",
  },
  {
    question: "How does Huntlo help interviews get attended?",
    answer:
      "Voice confirmation and reminder calls check that the candidate still plans to attend, and a missed interview can be rescheduled.",
  },
  {
    question: "Can enterprises customize hiring workflows?",
    answer:
      "Yes. Enterprise teams can run self-scheduling, confirmations and reminders with governance, integrations, scalability and multi-recruiter support.",
  },
  {
    question: "How do AI Recruiting Agents improve scheduling?",
    answer:
      "Scheduling agents confirm times, send reminders and reschedule no-shows. Recruiters remain responsible for relationships and hiring decisions.",
  },
  {
    question: "What languages can confirmation calls use?",
    answer:
      "Voice confirmation and reminder calls can run in Hindi, English and regional languages.",
  },
  {
    question: "Who is AI interview scheduling built for?",
    answer:
      "Enterprise hiring teams, GCC teams, technical recruiters, staffing firms, recruitment agencies and high-volume teams that need interviews booked and attended.",
  },
  {
    question: "Does Huntlo replace human coordination?",
    answer:
      "No. AI handles booking, confirmation and reminders. People remain responsible for relationships, exceptions and hiring outcomes.",
  },
  {
    question: "How does this fit Huntlo's broader positioning?",
    answer:
      "Interview scheduling sits with Huntlo screening, reminders and follow-up, so a booked interview stays on the same candidate record.",
  },
  {
    question: "Will recruiters still manage interview logistics?",
    answer:
      "Yes. Recruiters review exceptions, panel changes and hiring decisions. The agent handles routine booking, confirmation and reminder calls.",
  },
  {
    question: "Can Huntlo support high-volume interview operations?",
    answer:
      "Yes. Teams can use self-scheduling, voice confirmations and reminders for enterprise, GCC, staffing, agency and high-volume hiring.",
  },
  {
    question: "How does a candidate reschedule?",
    answer:
      "If a candidate cannot attend, the reminder flow can collect a new time and leave the updated booking for recruiter review.",
  },
  {
    question: "How do I get started with Huntlo interview scheduling?",
    answer:
      "Book a demo to see self-scheduling, voice confirmation and reminder calls in your hiring process, or create an account to get started.",
  },
] as const;
