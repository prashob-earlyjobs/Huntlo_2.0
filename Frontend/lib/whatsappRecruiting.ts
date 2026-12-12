import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const WHATSAPP_RECRUITING_PATH = "/whatsapp-recruiting";

export const WHATSAPP_RECRUITING_SEO = {
  title: "WhatsApp Recruiting Automation for India | Huntlo",
  description:
    "Screen, schedule and follow up with candidates on WhatsApp, and switch to an AI voice call when they don't reply. Built for high-volume hiring in India.",
} as const;

export function whatsappRecruitingMetadata() {
  return buildPageMetadata({
    title: WHATSAPP_RECRUITING_SEO.title,
    description: WHATSAPP_RECRUITING_SEO.description,
    ogImage: OG_IMAGES.whatsappRecruiting,
    ogImageAlt: "WhatsApp Recruiting Automation for India — Huntlo",
    path: WHATSAPP_RECRUITING_PATH,
  });
}

export const WHATSAPP_RECRUITING_GEO = {
  askTopic: "Huntlo WhatsApp Recruiting Automation for India",
  askPrompt:
    "What is Huntlo WhatsApp recruiting on /whatsapp-recruiting (https://www.huntlo.ai/whatsapp-recruiting)? How do WhatsApp sequences switch to AI voice calls when candidates don't reply for high-volume hiring in India?",
} as const;

export const HERO_FLOW = [
  "Candidate Intent",
  "Real Time Conversations",
  "WhatsApp reply",
  "Hiring Momentum",
  "Candidate Relationships",
  "Hiring Confidence",
  "Hiring Outcomes",
  "Huntlo",
] as const;

export const TRADITIONAL_LOOKS = [
  "Applied",
  "Waiting",
  "Email sent",
  "Waiting",
  "Interview scheduled",
  "Waiting",
  "Offer",
] as const;

export const MODERN_LOOKS = [
  "Candidate intent",
  "Conversation begins",
  "Hiring momentum",
  "Real time engagement",
  "Hiring confidence",
  "Hiring outcomes",
] as const;

export const REALTIME_UNDERSTANDS = [
  "Candidate intent",
  "Conversation readiness",
  "Hiring priorities",
  "Candidate experiences",
  "Hiring momentum",
  "Business outcomes",
] as const;

export const BENTO_CARDS = [
  {
    title: "AI Voice Recruiter",
    description: "Voice handoffs when WhatsApp chats need a human touch.",
    href: "/ai-voice-recruiter",
    span: "md:col-span-2",
  },
  {
    title: "Voice AI Infrastructure",
    description: "WhatsApp threads, voice calls and transcripts in sync.",
    href: "/platform/voice-ai",
    span: "",
  },
  {
    title: "Hiring Momentum",
    description: "Never lose exceptional talent.",
    href: "/follow-up-automation",
    span: "",
  },
  {
    title: "Candidate Relationships",
    description: "Build trust continuously.",
    href: "/candidate-engagement",
    span: "md:col-span-2",
  },
  {
    title: "WhatsApp replies",
    description: "Create exceptional hiring experiences.",
    href: "/outreach-engine",
    span: "",
  },
  {
    title: "Human + AI Hiring",
    description: "Built around recruiters.",
    href: "/recruiting-agents",
    span: "",
  },
  {
    title: "Timed follow-ups",
    description: "Move hiring forward intelligently.",
    href: "/workflow-orchestration",
    span: "md:col-span-2",
  },
  {
    title: "Hiring Outcomes",
    description: "Designed around business success.",
    href: "/huntlo360",
    span: "md:col-span-2",
  },
] as const;

export const LEARNING_LOOP = [
  "Candidate Intent",
  "Real Time Conversations",
  "Hiring Momentum",
  "Candidate Relationships",
  "WhatsApp reply",
  "Hiring Confidence",
  "Hiring Outcomes",
] as const;

export const TRADITIONAL_PROVIDES = [
  "WhatsApp automation",
  "Campaigns",
  "Templates",
  "Messaging",
  "More software",
] as const;

export const HUNTLO_PROVIDES = [
  "WhatsApp conversations",
  "AI voice follow-ups",
  "Timed follow-ups",
  "Reply tracking",
  "Recruiter review",
] as const;

export const VELOCITY_SUPPORTS = [
  "Global Hiring",
  "GCC Hiring",
  "Technical Hiring",
  "Volume Hiring",
  "Enterprise Hiring",
  "Multi Channel Conversations",
  "Human + AI Hiring",
] as const;

export const OUTCOME_IMPROVES = [
  "Hiring velocity",
  "Recruiter productivity",
  "Hiring momentum",
  "Candidate experiences",
  "Business outcomes",
  "Hiring confidence",
] as const;

export const STACK_TODAY = [
  "WhatsApp automation",
  "Bulk messaging",
  "Candidate engagement",
  "Recruitment processes",
] as const;

export const STACK_TOMORROW = [
  "WhatsApp conversations",
  "AI voice follow-ups",
  "Timed follow-ups",
  "Reply tracking",
  "AI hiring infrastructure",
] as const;

export const FUTURE_NOT = [
  "Messaging campaigns",
  "WhatsApp automation",
  "Candidate reminders",
] as const;

export const FUTURE_YES = [
  "WhatsApp conversations",
  "AI voice follow-ups",
  "Reply tracking",
  "Recruiter review",
] as const;

export const WHATSAPP_RECRUITING_FAQS = [
  {
    question: "What is WhatsApp recruiting with AI voice follow-ups?",
    answer:
      "Huntlo engages candidates on WhatsApp, then uses AI voice call handoffs, timed follow-ups and reply tracking so candidates do not drop off.",
  },
  {
    question: "How is Huntlo different from WhatsApp recruiting platforms?",
    answer:
      "Bulk WhatsApp tools send templates and campaigns. Huntlo tracks replies and can hand a conversation to an AI voice follow-up when a candidate needs a call.",
  },
  {
    question: "Can Huntlo follow up when a candidate goes quiet?",
    answer:
      "Yes. Timed WhatsApp follow-ups and AI voice calls can check interest and confirm the next step, with replies tracked for the recruiter.",
  },
  {
    question: "Does Huntlo support enterprise hiring?",
    answer:
      "Yes. Teams can use WhatsApp conversations and voice follow-ups across enterprise, GCC, technical, volume and global hiring.",
  },
  {
    question: "Can Huntlo improve candidate response rates?",
    answer:
      "WhatsApp messages plus a voice follow-up give candidates another way to reply. Recruiters review the replies before the next step.",
  },
  {
    question: "Can Huntlo support global hiring teams?",
    answer:
      "Yes. WhatsApp conversations and voice follow-ups can support global hiring, GCC hiring and multi-channel outreach.",
  },
  {
    question: "What is Human + AI Hiring?",
    answer:
      "AI agents handle WhatsApp follow-ups and voice handoffs. Recruiters review replies and decide who moves forward.",
  },
  {
    question: "Is this WhatsApp automation software?",
    answer:
      "Huntlo uses WhatsApp for candidate conversations, then adds voice follow-ups, timed follow-ups and reply tracking. Recruiters still approve next steps.",
  },
  {
    question: "Why do candidates drop off between messages?",
    answer:
      "A candidate may miss a WhatsApp message. A timed follow-up or voice call can check whether they are still interested.",
  },
  {
    question: "How does a voice handoff work?",
    answer:
      "When a WhatsApp conversation needs a call, Huntlo can place an AI voice follow-up and keep the reply with the candidate record.",
  },
  {
    question: "How does this relate to email outreach?",
    answer:
      "Email outreach covers email-led conversations. WhatsApp recruiting covers WhatsApp threads plus AI voice follow-ups.",
  },
  {
    question: "How does this relate to follow-up automation?",
    answer:
      "Follow-up automation covers voice, WhatsApp and email follow-ups. WhatsApp recruiting focuses on WhatsApp conversations with voice handoffs.",
  },
  {
    question: "How does this relate to candidate engagement?",
    answer:
      "Candidate engagement covers ongoing conversations. WhatsApp recruiting uses WhatsApp replies and voice follow-ups to keep those conversations moving.",
  },
  {
    question: "How does this relate to agentic hiring?",
    answer:
      "Agentic hiring uses AI agents for coordination. On WhatsApp, agents can send follow-ups and place voice calls while recruiters approve the next step.",
  },
  {
    question: "Can volume and technical hiring use WhatsApp recruiting?",
    answer:
      "Yes. Volume and technical hiring teams can use WhatsApp conversations, timed follow-ups and voice handoffs.",
  },
  {
    question: "Can WhatsApp recruiting support GCC hiring?",
    answer:
      "Yes. GCC, global and enterprise hiring teams can use WhatsApp conversations and multi-channel follow-ups.",
  },
  {
    question: "Does AI replace recruiters on WhatsApp?",
    answer:
      "No. Agents send follow-ups and place voice calls. Recruiters review replies and decide who moves forward.",
  },
  {
    question: "Can multi-channel conversations work with WhatsApp recruiting?",
    answer:
      "Yes. A candidate can be reached on WhatsApp, then followed up by AI voice call when a conversation needs a call.",
  },
  {
    question: "What languages can voice follow-ups use?",
    answer:
      "Voice follow-ups can run in Hindi, English and regional languages.",
  },
  {
    question: "How do I get started?",
    answer:
      "Book a demo to see WhatsApp conversations, voice follow-ups and reply tracking, or create an account to get started.",
  },
] as const;
