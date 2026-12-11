import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const AI_RECRUITING_AGENT_PATH = "/ai-recruiting-agent";

export const AI_RECRUITING_AGENT_SEO = {
  title: "AI Recruiting Agent That Calls and Screens | Huntlo",
  description:
    "Huntlo's AI recruiting agent calls applicants, screens them by voice, books interviews and follows up, then hands qualified candidates to your recruiters.",
} as const;

export function aiRecruitingAgentMetadata() {
  return buildPageMetadata({
    title: AI_RECRUITING_AGENT_SEO.title,
    description: AI_RECRUITING_AGENT_SEO.description,
    ogImage: OG_IMAGES.aiRecruitingAgent,
    ogImageAlt: "AI Recruiting Agent That Calls and Screens — Huntlo",
    path: AI_RECRUITING_AGENT_PATH,
  });
}

export const AI_RECRUITING_AGENT_GEO = {
  askTopic: "Huntlo AI recruiting agent",
  askPrompt:
    "What is Huntlo's AI recruiting agent on /ai-recruiting-agent (https://www.huntlo.ai/ai-recruiting-agent)? How does it call applicants, screen them by voice, book interviews and follow up before handing qualified candidates to recruiters?",
} as const;

export const HERO_FLOW = [
  "Applicant applies",
  "Voice call placed",
  "Role questions asked",
  "Availability checked",
  "Interview booked",
  "Follow-up completed",
  "Qualified handoff",
  "Recruiters decide",
] as const;

export const AGENT_CARDS = [
  {
    title: "Voice screening calls",
    description: "Call applicants and ask role-specific questions by voice.",
    href: "/ai-screening-agent",
    span: "md:col-span-2",
  },
  {
    title: "Availability and pay checks",
    description: "Capture notice period, shifts, location and compensation on the call.",
    href: "/ai-voice-recruiter",
    span: "",
  },
  {
    title: "Interview booking",
    description: "Offer slots and book interviews after a candidate qualifies.",
    href: "/ai-scheduling-agent",
    span: "",
  },
  {
    title: "Follow-up calls",
    description: "Follow up when candidates miss a call or need the next step confirmed.",
    href: "/follow-up-automation",
    span: "md:col-span-2",
  },
  {
    title: "Transcripts and scores",
    description: "Return structured answers, scores and transcripts for review.",
    href: "/platform/conversation-intelligence",
    span: "",
  },
  {
    title: "Recruiter handoff",
    description: "Hand qualified candidates to recruiters before anyone advances.",
    href: "/ai-voice-recruiter",
    span: "",
  },
  {
    title: "Languages",
    description: "Speak with candidates in Hindi, English and regional languages.",
    href: "/in/ai-recruiting-agent",
    span: "md:col-span-2",
  },
  {
    title: "Works beside your ATS",
    description: "Keep your ATS as the system of record while the agent runs the calls.",
    href: "/platform",
    span: "md:col-span-2",
  },
] as const;

export const HUMAN_AI_EQUATION = [
  "AI voice call",
  "Screening answers",
  "Interview booking",
  "Follow-up",
  "Recruiter review",
] as const;

export const LEARNING_LOOP = [
  "New applicant",
  "Outbound voice call",
  "Role-specific screening",
  "Availability and interest",
  "Interview booked",
  "Follow-up if needed",
  "Transcript and score",
  "Recruiter decides",
] as const;

export const NEVER_SLEEP_SIGNALS = [
  "Applicant intake",
  "Screening questions",
  "Availability",
  "Compensation",
  "Interview slots",
  "Missed-call follow-up",
  "Transcript review",
  "Qualified handoff",
] as const;

export const NEVER_SLEEP_ACROSS = [
  "High-volume applicant queues",
  "Voice screening calls",
  "Interview booking",
  "Candidate follow-ups",
  "Recruiter review queues",
] as const;

export const INTELLIGENCE_LAYER = [
  {
    title: "Call applicants",
    description: "Reach new applicants by voice instead of waiting for a manual dial.",
    href: "/ai-voice-recruiter",
    span: "md:col-span-2",
  },
  {
    title: "Screen by voice",
    description: "Ask role questions and capture answers with transcripts.",
    href: "/ai-screening-agent",
    span: "",
  },
  {
    title: "Book interviews",
    description: "Move qualified candidates into interview slots.",
    href: "/ai-interview-agent",
    span: "",
  },
  {
    title: "Follow up",
    description: "Call back candidates who missed the first conversation.",
    href: "/follow-up-automation",
    span: "md:col-span-2",
  },
  {
    title: "Score and shortlist",
    description: "Prepare a reviewable shortlist from the screening conversation.",
    href: "/screening",
    span: "",
  },
  {
    title: "Keep recruiters in charge",
    description: "Recruiters review transcripts and make every hiring decision.",
    href: "/human-ai-hiring",
    span: "",
  },
  {
    title: "Schedule reminders",
    description: "Confirm interviews with voice reminders after booking.",
    href: "/ai-scheduling-agent",
    span: "md:col-span-2",
  },
  {
    title: "Platform modules",
    description: "Use the same voice agents across sourcing, screening and scheduling.",
    href: "/platform",
    span: "md:col-span-2",
  },
] as const;

export const ENTERPRISE_BUILT_FOR = [
  { label: "Enterprise hiring teams", href: "/solutions/enterprise-hiring" },
  { label: "High-volume hiring", href: "/ai-voice-screening-high-volume-hiring" },
  { label: "GCCs", href: "/solutions/global-capability-centers" },
  { label: "India hiring teams", href: "/in/ai-recruiting-agent" },
  { label: "Staffing firms", href: "/solutions/staffing-agencies" },
  { label: "Recruitment agencies", href: "/ai-recruiting-staffing-agencies" },
  { label: "BPO hiring", href: "/in/ai-voice-bpo-recruitment" },
] as const;

export const ENTERPRISE_SUPPORTS = [
  "Recruiter review gates",
  "Call transcripts",
  "Screening scores",
  "ATS beside the workflow",
  "Hindi, English and regional languages",
  "Follow-up after missed calls",
] as const;

export const STACK_TODAY = [
  "Applications arrive",
  "Recruiters dial one by one",
  "Notes sit in separate tools",
  "Interviews wait on first contact",
  "Qualified candidates go cold",
] as const;

export const STACK_TOMORROW = [
  "AI recruiting agent calls applicants",
  "Voice screening captures fit and availability",
  "Interviews are booked for qualified candidates",
  "Follow-ups keep candidates moving",
  "Recruiters review transcripts and decide",
] as const;

export const INFRA_NOT = [
  "Manual first-call lists",
  "Unstructured screening notes",
  "Missed follow-ups",
  "Recruiters dialing every applicant",
] as const;

export const INFRA_YES = [
  "Voice screening at applicant volume",
  "Interview booking after qualification",
  "Follow-up calls with transcripts",
  "Qualified handoff to recruiters",
  "Recruiter control of every decision",
  "Hindi, English and regional language calls",
] as const;

export const FUTURE_NOT = [
  "Waiting for a recruiter to place every first call",
  "Screening answers scattered across inboxes",
  "Interview booking left until later",
] as const;

export const FUTURE_YES = [
  "AI recruiting agent calls and screens",
  "Qualified candidates booked for interview",
  "Follow-ups completed with transcripts",
  "Recruiters decide who moves forward",
] as const;

export const AI_RECRUITING_AGENT_FAQS = [
  {
    question: "What does Huntlo's AI recruiting agent do?",
    answer:
      "Huntlo's AI recruiting agent calls applicants, screens them by voice, books interviews and follows up, then hands qualified candidates to your recruiters.",
  },
  {
    question: "How does the AI recruiting agent screen candidates?",
    answer:
      "The agent places a voice call, asks role-specific questions, checks availability and pay, and returns transcripts and scores so recruiters can review who is qualified.",
  },
  {
    question: "Does the AI recruiting agent replace recruiters?",
    answer:
      "No. The agent handles calling, screening, booking and follow-up. Recruiters review transcripts and scores, then make every hiring decision.",
  },
  {
    question: "Can the agent book interviews?",
    answer:
      "Yes. After a candidate qualifies on the screening call, the agent can book an interview and follow up so the candidate reaches your recruiters with the next step already arranged.",
  },
  {
    question: "What happens after a candidate is screened?",
    answer:
      "Qualified candidates are handed to recruiters with the call transcript, screening answers and score. Recruiters decide whether the candidate advances.",
  },
  {
    question: "Which languages can the AI recruiting agent use?",
    answer:
      "Huntlo AI voice agents call and screen candidates in Hindi, English and regional languages.",
  },
  {
    question: "Does Huntlo work with our ATS?",
    answer:
      "Yes. Your ATS stays the system of record. The AI recruiting agent runs calling, screening, booking and follow-up beside it, and recruiters keep control of outcomes.",
  },
  {
    question: "Can this handle high-volume applicant queues?",
    answer:
      "Yes. The agent can call applicants at volume, screen them by voice and follow up, so recruiters spend time on qualified candidates instead of first-contact dialing.",
  },
  {
    question: "What do recruiters receive after each call?",
    answer:
      "Recruiters receive structured screening answers, a score and a transcript, plus the booked interview or follow-up status when those steps apply.",
  },
  {
    question: "How do I get started?",
    answer:
      "Book a demo or start a 7-day free trial to see the AI recruiting agent call, screen, book and follow up with applicants.",
  },
] as const;
