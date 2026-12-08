import type { PlatformModuleConfig } from "@/lib/platform/moduleTypes";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";
import { V2_HOME_PATH } from "@/lib/v2Nav";

export const PLATFORM_AI_ENGAGEMENT_PATH = "/platform/ai-engagement";

export const PLATFORM_AI_ENGAGEMENT_SEO = {
  title: "AI Candidate Engagement & Follow-Up Calls | Huntlo",
  description:
    "Keep every candidate moving with AI voice calls, WhatsApp and email follow-ups, reply handling and clean recruiter handoffs, all logged on one timeline.",
} as const;

export const PLATFORM_AI_ENGAGEMENT: PlatformModuleConfig = {
  path: PLATFORM_AI_ENGAGEMENT_PATH,
  seo: PLATFORM_AI_ENGAGEMENT_SEO,
  breadcrumbs: [
    { name: "Home", href: V2_HOME_PATH },
    { name: "Platform", href: "/platform" },
    { name: "AI Engagement", href: PLATFORM_AI_ENGAGEMENT_PATH },
  ],
  eyebrow: "Huntlo · AI Engagement",
  h1: "AI Candidate Engagement & Follow-Up Calls",
  heroBody:
    "Keep every candidate moving with AI voice calls, WhatsApp and email follow-ups, reply handling and clean recruiter handoffs — all logged on one timeline with transcripts in Hindi, English and regional languages where voice is used.",
  heroPills: [
    { icon: "users", label: "Audience" },
    { icon: "clipboard", label: "Voice & message" },
    { icon: "userCheck", label: "Handoff" },
  ],
  problemBody:
    "When outreach drafts, channel replies and follow-up ownership sit in different tools, recruiting teams spend more time reconstructing who was contacted and what they said than moving the conversation forward. A clearer engagement workflow keeps the permitted audience, the voice or message response captured, and the next responsible action visible.",
  answerH2: "What is AI Engagement?",
  answerBody:
    "AI Engagement coordinates AI voice calls, WhatsApp and email follow-ups, reply handling and recruiter handoffs on one timeline so every candidate keeps moving without losing context.",
  answerNote:
    "Verified first-party outreach context remains available on the Candidate Outreach capability page. This module page focuses on coordinating voice, replies and recruiter handoffs.",
  howStages: [
    {
      title: "Permitted audience",
      source: "Shortlist or campaign audience rules",
      captured: "Who may be contacted and why",
      owner: "Recruiter confirms audience scope",
    },
    {
      title: "Message or call",
      source: "Role context and outreach intent",
      captured: "Voice script or message draft for review",
      owner: "Recruiter owns framing",
    },
    {
      title: "Supported channel",
      source: "AI voice, WhatsApp or email",
      captured: "Channel selection, call status or send status",
      owner: "Recruiter chooses the channel",
    },
    {
      title: "Response",
      source: "Candidate reply, call outcome or no-response signal",
      captured: "Reply content, transcript and outcome status",
      owner: "Recruiter reviews the response",
    },
    {
      title: "Opt-out handling",
      source: "Candidate preference or stop request",
      captured: "Contact preference recorded",
      owner: "System surfaces; recruiter respects",
    },
    {
      title: "Human follow-up",
      source: "Reply or transcript ready for action",
      captured: "Assigned next step with owner",
      owner: "Recruiter owns consequential follow-up",
    },
  ],
  productVariant: "engagement",
  whoCards: [
    {
      icon: "building",
      title: "Recruitment agencies",
      body: "Keep desk outreach, replies and client-ready handoffs organised so recruiters act with clearer conversation context.",
      href: "/ai-recruiting-staffing-agencies",
      linkLabel: "Staffing agency workflows",
    },
    {
      icon: "users",
      title: "Talent acquisition teams",
      body: "Connect shortlists to outreach and follow-ups without inventing reply rates or unverified deployment claims.",
      href: "/candidate-outreach",
      linkLabel: "Candidate Outreach capability",
    },
    {
      icon: "headphones",
      title: "BPO hiring teams",
      body: "Coordinate high-volume candidate follow-ups where channel replies and next owners need to stay visible.",
      href: "/in/ai-voice-bpo-recruitment",
      linkLabel: "BPO recruitment page",
    },
  ],
  trustStatement: "“I can interview Thursday afternoon, but evenings are not possible.”",
  trustSuggestion: "Suggested next step: offer Thursday slots and pause evening outreach for this candidate.",
  trustDecision: "Recruiter confirms the interview slot and sends the calendar invite.",
  faqs: [
    {
      question: "What is AI Engagement?",
      answer:
        "Keep every candidate moving with AI voice calls, WhatsApp and email follow-ups, reply handling and clean recruiter handoffs, all logged on one timeline.",
    },
    {
      question: "Does the website include a live voice demo?",
      answer:
        "No. The website shows visual workflows and offers a way to request a product demonstration.",
    },
    {
      question: "Can this replace a human recruiter or HR team?",
      answer:
        "Huntlo is positioned to support routine workflows and information organisation; consequential decisions and sensitive follow-ups require appropriate human oversight.",
    },
    {
      question: "How do we evaluate this for our team?",
      answer:
        "Use the Book a Demo form to share your workflow, hiring volume or workforce context and discuss verified product capabilities.",
    },
  ],
  finalCtaBody:
    "Share your outreach volume, channel mix or follow-up workflow and review verified product capabilities with the Huntlo team.",
  related: [
    { label: "AI Voice Recruiter", href: "/ai-voice-recruiter" },
    { label: "Voice AI Infrastructure", href: "/platform/voice-ai" },
    { label: "AI Voice Interviews", href: "/capabilities/ai-voice-interviews" },
    { label: "Candidate Outreach (verified)", href: "/candidate-outreach" },
  ],
  aboutName: "Huntlo AI Engagement",
};

export function platformAiEngagementMetadata() {
  return buildPageMetadata({
    title: PLATFORM_AI_ENGAGEMENT_SEO.title,
    description: PLATFORM_AI_ENGAGEMENT_SEO.description,
    path: PLATFORM_AI_ENGAGEMENT_PATH,
    ogImage: OG_IMAGES.platformAiEngagement,
    ogImageAlt: "AI Candidate Engagement & Follow-Up Calls — Huntlo",
  });
}

export function platformAiEngagementPageUrl() {
  return absoluteUrl(PLATFORM_AI_ENGAGEMENT_PATH);
}
