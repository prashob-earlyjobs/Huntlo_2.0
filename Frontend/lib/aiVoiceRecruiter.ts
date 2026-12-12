import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const AI_VOICE_RECRUITER_PATH = "/ai-voice-recruiter";

export const AI_VOICE_RECRUITER_SEO = {
  title: "AI Voice Recruiter: Hindi & English Phone Screens | Huntlo",
  description:
    "Huntlo's AI voice recruiter calls every applicant 24/7 in Hindi, English and regional languages, then screens, scores and books interviews for recruiters.",
} as const;

export function aiVoiceRecruiterMetadata() {
  return buildPageMetadata({
    title: AI_VOICE_RECRUITER_SEO.title,
    description: AI_VOICE_RECRUITER_SEO.description,
    ogImage: OG_IMAGES.aiVoiceRecruiter,
    ogImageAlt: "AI Voice Recruiter: Hindi & English Phone Screens — Huntlo",
    path: AI_VOICE_RECRUITER_PATH,
  });
}

export const AI_VOICE_RECRUITER_GEO = {
  askTopic: "Huntlo AI Voice Recruiter",
  askPrompt:
    "What is Huntlo AI Voice Recruiter on /ai-voice-recruiter (https://www.huntlo.ai/ai-voice-recruiter)? How does it call, qualify, and shortlist candidates before recruiters spend time screening?",
} as const;

/** Production default; the live limit comes from the demo API response. */
export const DEMO_CALL_LIMIT = 5;

export const DEMO_JOBS = [
  "Customer Care Executive",
  "Business Development Executive",
  "MERN Developer",
  "Delivery Partner",
  "Real Estate Property Visit – Feedback Call",
  "Real Estate Property Requirement Call",
  "Real Estate Alice Greens Call",
  "Real Estate DMX Urban Greens Call",
  "KYC Incomplete Follow-up",
] as const;

export const TRUST_METRICS = [
  { value: "80%", label: "Less Manual Screening" },
  { value: "5x", label: "Faster Candidate Qualification" },
  { value: "24×7", label: "AI Recruiter Availability" },
  { value: "100%", label: "Conversation Logs" },
] as const;

export const SAMPLE_CALLS = [
  {
    title: "Customer Care Executive",
    src: "/audio/constomercare%20executive.wav",
  },
  {
    title: "Delivery Partner",
    src: "/audio/delivery%20boy.wav",
  },
  {
    title: "Onboarding Agent",
    src: "/audio/Onboarding%20agent.wav",
  },
  {
    title: "Sales Executive",
    src: "/audio/Sales%20Executive.wav",
  },
] as const;

export const TODAY_STEPS = [
  "Search",
  "Find Number",
  "Call",
  "Repeat Questions",
  "Take Notes",
  "Update ATS",
  "Repeat",
] as const;

export const HUNTLO_STEPS = [
  "AI Finds Candidates",
  "AI Calls",
  "AI Qualifies",
  "AI Scores",
  "Interview Ready",
  "Recruiter Reviews",
] as const;

export const CAPABILITIES = [
  "Calls candidates automatically",
  "Human-like conversations",
  "Understands candidate responses",
  "Screens based on your JD",
  "Answers FAQs",
  "Detects interest",
  "Captures notice period",
  "Salary expectations",
  "Availability",
  "Interview readiness",
  "Sends recruiter summary",
] as const;

export const CONVERSATION = [
  {
    speaker: "AI" as const,
    text: "Hi Rahul, I'm calling regarding the Backend Engineer opportunity at ABC Technologies. Is this a good time to talk?",
  },
  { speaker: "Candidate" as const, text: "Yes." },
  {
    speaker: "AI" as const,
    text: "Great. I have a few quick questions. How many years have you worked with Node.js in production?",
  },
  {
    speaker: "Candidate" as const,
    text: "About five years — mostly APIs, queues, and Postgres.",
  },
  {
    speaker: "AI" as const,
    text: "What's your notice period, and the compensation range you're considering?",
  },
  {
    speaker: "Candidate" as const,
    text: "30 days. Around 18 LPA.",
  },
  {
    speaker: "AI" as const,
    text: "Would you be open to an interview this week if the team shortlists you?",
  },
  { speaker: "Candidate" as const, text: "Yes, I'm interested." },
] as const;

export const SCORE_ROWS = [
  { label: "Node.js", stars: 5 },
  { label: "Communication", stars: 5 },
  { label: "Relevant Experience", stars: 4 },
] as const;

export const WORKFLOW = [
  "Hiring Need",
  "AI Search",
  "People Scout",
  "AI Voice Recruiter",
  "Candidate Qualified",
  "Recruiter Review",
  "Interview",
  "Hire",
] as const;

export const WHY_CARDS = [
  {
    title: "Human-like Conversations",
    description: "Natural conversations that adapt based on candidate responses.",
  },
  {
    title: "JD-aware Interviews",
    description: "Every call is personalized using your job description.",
  },
  {
    title: "Automatic Qualification",
    description: "AI identifies relevant candidates before recruiters spend time.",
  },
  {
    title: "Smart Summaries",
    description: "Every conversation becomes structured recruiter insights.",
  },
  {
    title: "Works 24×7",
    description: "Candidates respond when they're available.",
  },
  {
    title: "Integrated Workflow",
    description: "Works seamlessly with Huntlo sourcing and campaigns.",
  },
] as const;

export const TEAMS = [
  { title: "Startup Hiring", description: "Founders get a shortlist without building a recruiting desk." },
  { title: "Agency Recruiting", description: "Screen client roles overnight and send interview-ready profiles." },
  { title: "Staffing Firms", description: "Run high-volume calls without adding coordinators." },
  { title: "Enterprise TA", description: "Standardize screening across teams with audit-ready logs." },
  { title: "Bulk Hiring", description: "Qualify hundreds of applicants before a recruiter opens a profile." },
  { title: "Campus Hiring", description: "Ask the same role questions, fairly, at campus scale." },
] as const;

export const SECURITY = [
  "Role Based Access",
  "Audit Logs",
  "Encrypted Calls",
  "GDPR Ready",
  "SOC2 Roadmap",
  "API Ready",
  "ATS Integrations",
] as const;

export const AI_VOICE_RECRUITER_SOFTWARE = {
  name: "Huntlo AI Voice Recruiter",
  description:
    "AI Voice Recruiter calls candidates, asks role-specific questions, qualifies intent, and delivers interview-ready shortlists — before recruiters spend a minute on the phone.",
  featureList: [
    "Automated candidate screening calls",
    "Human-like voice conversations",
    "Multi-language support (Hindi, English, regional)",
    "JD-aware interview questions",
    "Automatic qualification & scoring",
    "Structured recruiter summaries",
    "24×7 availability",
    "ATS integration ready",
  ],
} as const;

export const AI_VOICE_BEFORE = [
  "Manual dialing & voicemails",
  "Repeating identical questions",
  "Handwritten notes & memory",
  "Inconsistent screening depth",
  "Pipeline bottlenecked on recruiter time",
  "No standardized candidate scores",
] as const;

export const AI_VOICE_AFTER = [
  "AI calls candidates 24×7",
  "JD-personalized questions every call",
  "Structured summaries auto-generated",
  "Consistent screening for every applicant",
  "Recruiters review shortlists, not dial lists",
  "AI scores skills, communication & fit",
] as const;

export const AI_VOICE_FEATURES = [
  { title: "Natural Voice", description: "Conversational AI that sounds human, not robotic.", icon: "speech" as const },
  { title: "Local Languages", description: "Screen in Hindi, English, and regional languages.", icon: "languages" as const },
  { title: "24×7 Availability", description: "Candidates respond when convenient, not during business hours.", icon: "clock" as const },
  { title: "Structured Outcomes", description: "Every call produces scores, tags, and recruiter-ready summaries.", icon: "checklist" as const },
] as const;

export const AI_VOICE_INTERNAL_LINKS = [
  { href: "/platform/voice-ai", label: "Voice AI Infrastructure", note: "Platform depth for hiring & HR teams" },
  { href: "/capabilities/ai-voice-interviews", label: "AI Voice Interviews", note: "Feature specs for structured screens" },
  { href: "/demo", label: "Book a Demo", note: "See the voice recruiter in action" },
] as const;

export const AI_VOICE_RELATED = [
  { href: "/platform/voice-ai", label: "Voice AI Infrastructure", note: "Languages, latency, APIs & workflows" },
  { href: "/capabilities/ai-voice-interviews", label: "AI Voice Interviews", note: "Screening criteria & transcripts" },
  {
    href: "/in/ai-voice-candidate-screening",
    label: "AI Voice Candidate Screening for India",
    note: "Screen thousands of applicants by AI phone call in Hindi, English and regional languages: fit, availability and pay checks with transcripts and scores.",
  },
  {
    href: "/in/ai-voice-interview-reminder-calls",
    label: "AI Interview Reminder Calls",
    note: "Confirm attendance and flag interview drop-offs",
  },
  {
    href: "/in/ai-voice-security-facility-staffing",
    label: "Security & Facility Staffing",
    note: "Voice screens for shifts, location and experience",
  },
  {
    href: "/in/ai-voice-campus-fresher-hiring",
    label: "Campus & Fresher Hiring",
    note: "Voice screens for students and freshers",
  },
  {
    href: "/talent-operations",
    label: "Talent Operations Automation",
    note: "Screening, scheduling and follow-up calls for HR teams",
  },
  {
    href: "/us/ai-contract-staffing-automation",
    label: "US Contract Staffing Automation",
    note: "Availability checks and follow-up for contract roles",
  },
  {
    href: "/us/recruitment-agency-automation",
    label: "US Recruitment Agency Automation",
    note: "Screening and follow-up across client mandates",
  },
  { href: "/ai-voice-screening-high-volume-hiring", label: "AI Voice Screening for High Volume", note: "Volume-focused screening" },
  { href: "/bulk-ai-calling-recruitment", label: "Bulk AI Calling for Recruitment", note: "Mass outreach campaigns" },
  { href: "/compare/bolna", label: "Bolna vs Huntlo", note: "Voice toolkit vs hiring system" },
  { href: "/compare/blue-machines", label: "Blue Machines vs Huntlo", note: "Horizontal voice platform vs HR workflows" },
  { href: "/compare/jivika", label: "Jivika vs Huntlo", note: "Frontline hiring AI India" },
  { href: "/compare/huntlo-vs-hunar-ai", label: "Hunar.ai vs Huntlo", note: "Voice AI hiring comparison" },
] as const;

/** Explicit capacity / language proof points for the commercial pillar page. */
export const AI_VOICE_SPECS = [
  {
    label: "Languages",
    value: "Hindi, English & regional languages",
  },
  {
    label: "Latency",
    value: "Confirm live-call latency for your telephony setup in a demo",
  },
  {
    label: "Calls/day",
    value: "Daily call volume depends on workspace setup; confirm capacity in a demo",
  },
  {
    label: "Control",
    value: "Recruiters review scores, transcripts & next steps",
  },
] as const;

/** Competitor comparison for the commercial pillar (high-level, not a full compare page). */
export const AI_VOICE_COMPARISON = [
  {
    name: "Huntlo",
    highlight: true,
    points: [
      "AI voice recruiter built for hiring workflows",
      "Hindi, English & regional language screens",
      "Scores, transcripts and interview booking for recruiters",
      "Recruiters stay in charge of every hire",
    ],
  },
  {
    name: "Hunar.ai",
    highlight: false,
    points: [
      "Voice AI + WhatsApp agents for India frontline hiring and HR",
      "Positioned around frontline and blue-collar India hiring",
      "Public materials describe 20+ languages and high daily call volume",
    ],
  },
  {
    name: "Bolna",
    highlight: false,
    points: [
      "No-code voice AI agent platform with a recruitment vertical",
      "Screening, scheduling and fluency tests; markets to agencies and RPOs",
      "Bolna is a voice toolkit; Huntlo is a hiring system",
    ],
  },
  {
    name: "Blue Machines",
    highlight: false,
    points: [
      "Enterprise voice AI platform from the Apna group",
      "Horizontal use across support, sales and ops, not HR-specific",
      "Public materials cite multilingual Indian-language voice agents",
    ],
  },
  {
    name: "Jivika",
    highlight: false,
    points: [
      "Early-stage AI-native hiring platform for India's frontline workforce",
      "Frontline focus with an early-mover narrative",
      "Public site describes AI matching for blue-collar roles",
    ],
  },
] as const;

export const AI_VOICE_SCORE_ROWS = [
  { label: "Node.js", stars: 5, detail: "" },
  { label: "Communication", stars: 5, detail: "" },
  { label: "Relevant Experience", stars: 4, detail: "" },
  { label: "Notice Period", stars: undefined, detail: "30 days" },
  { label: "Salary Expectation", stars: undefined, detail: "₹18 LPA" },
  { label: "Interview Ready", stars: undefined, detail: "Yes" },
] as const;

export const AI_VOICE_TRUST_METRICS = [
  { value: "80%", label: "Less Manual Screening" },
  { value: "5x", label: "Faster Candidate Qualification" },
  { value: "24×7", label: "AI Recruiter Availability" },
  { value: "100%", label: "Conversation Logs" },
] as const;

export const AI_VOICE_WORKFLOW = [
  {
    number: "01",
    title: "Trigger",
    subtitle: "Candidate replies",
    description: "The workflow starts when a candidate responds to outreach or completes an application.",
  },
  {
    number: "02",
    title: "Context",
    subtitle: "Role · history · consent",
    description: "System gathers job details, candidate history, and consent status to personalize the interaction.",
  },
  {
    number: "03",
    title: "Action",
    subtitle: "Next permitted step",
    description: "AI determines and executes the appropriate next action based on context and rules.",
  },
  {
    number: "04",
    title: "Exception",
    subtitle: "Escalate if needed",
    description: "Complex cases or edge conditions are flagged and routed to human recruiters.",
  },
  {
    number: "05",
    title: "Review",
    subtitle: "Recruiter visibility",
    description: "All interactions are logged with full transparency for recruiter review and audit.",
  },
] as const;

export const AI_VOICE_RECRUITER_FAQS = [
  {
    question: "Can AI replace recruiter screening?",
    answer:
      "It replaces the repetitive first screen — calling, repeating questions, and taking notes. Recruiters still decide who to interview and who to hire.",
  },
  {
    question: "How human does the conversation sound?",
    answer:
      "The recruiter agent speaks in natural turns, listens to answers, and follows up. It is built to feel like a short screening call, not a robocall script.",
  },
  {
    question: "Can AI answer candidate questions?",
    answer:
      "Yes. It can answer FAQs from the job description — role, location, work mode, and process — and flag anything it should hand to a recruiter.",
  },
  {
    question: "Can I customize questions?",
    answer:
      "Yes. Questions come from your job description and the signals you care about: skills, notice period, salary, availability, and interview readiness.",
  },
  {
    question: "Does it integrate with our ATS?",
    answer:
      "Huntlo is API-ready and built to sit beside your ATS. Qualified candidates, scores, and conversation summaries can move into the hiring pipeline your team already uses.",
  },
  {
    question: "Can AI qualify based on any JD?",
    answer:
      "Upload a job description or paste the role. The agent screens against that JD — title, must-have skills, and the questions a recruiter would ask first.",
  },
  {
    question: "How many demo calls do I get?",
    answer:
      `Each company receives ${DEMO_CALL_LIMIT} complimentary AI demo calls. The AI Recruiter calls the mobile number you enter and runs the same screen it would with a candidate.`,
  },
] as const;
