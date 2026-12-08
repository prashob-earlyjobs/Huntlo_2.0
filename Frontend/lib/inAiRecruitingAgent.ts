import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const IN_AI_RECRUITING_AGENT_PATH = "/in/ai-recruiting-agent";

export const IN_AI_RECRUITING_AGENT_SEO = {
  title: "AI Recruiting Agent for India Hiring | Huntlo",
  description:
    "Huntlo's AI recruiting agent calls, screens and follows up with candidates in Hindi, English and regional languages, with recruiters in full control.",
} as const;

export function inAiRecruitingAgentMetadata() {
  return buildPageMetadata({
    title: IN_AI_RECRUITING_AGENT_SEO.title,
    description: IN_AI_RECRUITING_AGENT_SEO.description,
    ogImage: OG_IMAGES.inAiRecruitingAgent,
    ogImageAlt: "AI Recruiting Agent for India Hiring — Huntlo",
    path: IN_AI_RECRUITING_AGENT_PATH,
  });
}

export const IN_AI_RECRUITING_AGENT_GEO = {
  askTopic: "Huntlo AI Recruiting Agent for India",
  askPrompt:
    "What is Huntlo's AI recruiting agent for India hiring on /in/ai-recruiting-agent (https://www.huntlo.ai/in/ai-recruiting-agent)? How does it call, screen and follow up in Hindi, English and regional languages with recruiters in control?",
} as const;

export const IN_AI_RECRUITING_AGENT_LINKS = [
  { label: "AI Voice Recruiter", href: "/ai-voice-recruiter" },
  { label: "Huntlo Voice AI", href: "/platform/voice-ai" },
  { label: "AI Voice Interviews", href: "/capabilities/ai-voice-interviews" },
  { label: "AI Voice Candidate Screening", href: "/in/ai-voice-candidate-screening" },
  { label: "Staffing Agencies", href: "/solutions/staffing-agencies" },
] as const;

export const IN_AI_RECRUITING_AGENT_FAQS = [
  {
    question: "What is an AI recruiting agent for India hiring?",
    answer:
      "Huntlo's AI recruiting agent calls, screens and follows up with candidates in Hindi, English and regional languages, then hands structured transcripts and scores to recruiters for review.",
  },
  {
    question: "Which languages does Huntlo support?",
    answer:
      "Huntlo AI voice agents support Hindi, English and regional languages so Indian hiring teams can screen high-volume roles without language barriers.",
  },
  {
    question: "Do recruiters stay in control?",
    answer:
      "Yes. AI agents handle calling, screening and follow-ups; recruiters approve shortlists, decisions and next steps.",
  },
  {
    question: "How is this different from AI Voice Recruiter?",
    answer:
      "This India page focuses on commercial hiring for Indian teams. The AI Voice Recruiter page is the core voice product pillar with demos and deeper capability detail.",
  },
] as const;
