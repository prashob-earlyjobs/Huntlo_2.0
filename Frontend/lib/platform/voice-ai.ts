import type { PlatformModuleConfig } from "@/lib/platform/moduleTypes";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";
import { V2_HOME_PATH } from "@/lib/v2Nav";

export const PLATFORM_VOICE_PATH = "/platform/voice-ai";

export const PLATFORM_VOICE_SEO = {
  title: "Voice AI Infrastructure for Hiring & HR Teams | Huntlo",
  description:
    "Deploy AI voice agents that screen candidates, schedule interviews, confirm joining and check in on employees, with transcripts and human review built in.",
} as const;

export const PLATFORM_VOICE: PlatformModuleConfig = {
  path: PLATFORM_VOICE_PATH,
  seo: PLATFORM_VOICE_SEO,
  breadcrumbs: [
    { name: "Home", href: V2_HOME_PATH },
    { name: "Platform", href: "/platform" },
    { name: "Voice AI Infrastructure", href: PLATFORM_VOICE_PATH },
  ],
  eyebrow: "Huntlo · Voice AI infrastructure",
  h1: "Voice AI Infrastructure for hiring and HR teams",
  heroBody:
    "Deploy AI voice agents that screen candidates, schedule interviews, confirm joining and check in on employees in Hindi, English and regional languages — with transcripts, consent handling and recruiters in charge.",
  heroPills: [
    { icon: "userCheck", label: "Screening" },
    { icon: "clipboard", label: "Joining" },
    { icon: "headphones", label: "Check-in" },
  ],
  problemBody:
    "Generic voice stacks stop at telephony. Hiring and HR teams need voice AI infrastructure that covers screening → scheduling → joining confirmation → employee check-ins, with multilingual conversations, call recording, API access and human review on every consequential step.",
  answerH2: "What is Huntlo Voice AI Infrastructure?",
  answerBody:
    "Huntlo Voice AI Infrastructure is the platform layer for AI voice agents in hiring and HR: structured phone conversations, multilingual support, low-latency turn-taking, concurrent outbound capacity, telephony partners, consent and recording controls, recruiter-facing transcripts and API access — so TA and HR teams run workforce conversations without losing control.",
  answerNote:
    "Recruiters and HR stay accountable for hiring decisions, joining exceptions and sensitive follow-ups. AI handles the repetitive voice work.",
  proofPoints: [
    { label: "Languages", value: "Hindi, English & regional languages" },
    { label: "Latency", value: "Confirm conversational latency for your telephony setup in a demo" },
    { label: "Concurrency", value: "Parallel outbound screens at hiring volume; confirm concurrency in a demo" },
    { label: "Telephony", value: "Outbound and inbound voice calling for hiring and HR conversations" },
    { label: "Compliance / consent", value: "Consent handling on workforce calls, with recruiters in charge" },
    { label: "Call recording", value: "Call transcripts and human review built in" },
    { label: "API", value: "API access for triggering calls, pulling transcripts and syncing outcomes" },
  ],
  howStages: [
    {
      title: "Screening",
      source: "Applicant or role screening brief",
      captured: "Must-haves, availability, preference answers",
      owner: "Recruiter reviews qualification context",
    },
    {
      title: "Interview coordination",
      source: "Screening outcome ready for scheduling",
      captured: "Preferred slots and confirmation status",
      owner: "Recruiter or coordinator owns the booking",
    },
    {
      title: "Joining confirmation",
      source: "Offer-accepted or joining-date context",
      captured: "Joining intent and readiness signals",
      owner: "HR owns exceptions before Day 1",
    },
    {
      title: "Employee check-ins",
      source: "New-hire or pulse check schedule",
      captured: "Sentiment signals and open questions",
      owner: "HR reviews and acts on flagged cases",
    },
  ],
  productVariant: "voice",
  whoCards: [
    {
      icon: "building",
      title: "Recruitment agencies",
      body: "Keep high-volume screening conversations organised so desk recruiters receive clear context before client interviews.",
      href: "/ai-recruiting-staffing-agencies",
      linkLabel: "Staffing agency workflows",
    },
    {
      icon: "headphones",
      title: "BPO talent teams",
      body: "Support structured screening and follow-up conversations for contact-centre hiring with human review on next steps.",
      href: "/in/ai-voice-bpo-recruitment",
      linkLabel: "BPO recruitment page",
    },
    {
      icon: "truck",
      title: "Logistics hiring teams",
      body: "Organise availability, zone and licence checks for warehouse and delivery roles before interview scheduling.",
      href: "/in/ai-voice-logistics-warehouse-hiring",
      linkLabel: "Logistics hiring page",
    },
  ],
  trustStatement: "“I can cover the morning shift and start next Monday.”",
  trustSuggestion: "Suggested next step: confirm joining details with HR after recruiter review.",
  trustDecision: "HR confirms the joining date and shares site reporting instructions.",
  faqs: [
    {
      question: "What is Huntlo Voice AI Infrastructure?",
      answer:
        "It is Huntlo's platform for AI voice agents in hiring and HR — screening, scheduling, joining confirmation and employee check-ins — with multilingual calls, transcripts, consent handling and recruiters in charge.",
    },
    {
      question: "Which languages and capacity does it support?",
      answer:
        "Huntlo runs structured voice conversations in Hindi, English and regional languages, with low-latency turn-taking and concurrent outbound calling for high-volume hiring workflows.",
    },
    {
      question: "Can this replace a human recruiter or HR team?",
      answer:
        "No. Huntlo automates repetitive voice work. Consequential decisions, sensitive follow-ups and hiring outcomes stay with recruiters and HR.",
    },
    {
      question: "How do we evaluate this for our team?",
      answer:
        "Use the Book a Demo form to share your workflow, hiring volume or workforce context and review verified product capabilities with Huntlo.",
    },
  ],
  finalCtaBody:
    "Share your screening, interview coordination, joining or check-in workflow and review verified Voice AI Infrastructure with the Huntlo team.",
  related: [
    { label: "AI Voice Recruiter", href: "/ai-voice-recruiter" },
    { label: "AI Voice Interviews", href: "/capabilities/ai-voice-interviews" },
    { label: "Conversation Intelligence", href: "/platform/conversation-intelligence" },
    { label: "AI Hiring Agents", href: "/solutions/ai-hiring-agents" },
    { label: "AI Onboarding Agents", href: "/solutions/ai-onboarding-agents" },
    { label: "AI Retention Agents", href: "/solutions/ai-retention-agents" },
    { label: "Enterprise Hiring", href: "/solutions/enterprise-hiring" },
    { label: "Integrations", href: "/integrations" },
    { label: "AI Recruitment Analytics", href: "/capabilities/ai-recruitment-analytics" },
  ],
  aboutName: "Huntlo Voice AI Infrastructure",
};

export function platformVoiceMetadata() {
  return buildPageMetadata({
    title: PLATFORM_VOICE_SEO.title,
    description: PLATFORM_VOICE_SEO.description,
    path: PLATFORM_VOICE_PATH,
    ogImage: OG_IMAGES.platformVoiceAi,
    ogImageAlt: "Voice AI Infrastructure for Hiring & HR Teams — Huntlo",
  });
}

export function platformVoicePageUrl() {
  return absoluteUrl(PLATFORM_VOICE_PATH);
}
