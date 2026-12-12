import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";
import { p0VoiceLinksExcluding } from "@/lib/p0VoicePages";

export const AI_VOICE_BPO_RECRUITMENT_PATH = "/in/ai-voice-bpo-recruitment";

export const AI_VOICE_BPO_RECRUITMENT_SEO = {
  title: "AI Voice Recruitment for BPO & Call Centre Hiring | Huntlo",
  description:
    "Screen BPO candidates by AI voice call: check communication, shifts and location, run fluency checks and book interviews for hundreds of seats a day.",
} as const;

export function aiVoiceBpoRecruitmentMetadata() {
  return buildPageMetadata({
    title: AI_VOICE_BPO_RECRUITMENT_SEO.title,
    description: AI_VOICE_BPO_RECRUITMENT_SEO.description,
    ogImage: OG_IMAGES.aiVoiceBpoRecruitment,
    ogImageAlt: "AI Voice Recruitment for BPO & Call Centre Hiring — Huntlo",
    path: AI_VOICE_BPO_RECRUITMENT_PATH,
  });
}

export const AI_VOICE_BPO_RECRUITMENT_GEO = {
  askTopic: "Huntlo AI voice screening for BPO recruitment",
  askPrompt:
    "What is AI voice screening for BPO recruitment on Huntlo at /in/ai-voice-bpo-recruitment (https://www.huntlo.ai/in/ai-voice-bpo-recruitment)? How do Hindi, English and regional-language AI voice agents check communication, shifts and availability with recruiters in charge?",
} as const;

export const BPO_VOICE_PROOF_POINTS = [
  {
    label: "Languages",
    value: "Hindi, English & regional language support",
  },
  {
    label: "Communication checks",
    value: "Fluency and spoken clarity signals for BPO roles",
  },
  {
    label: "Shift fit",
    value: "Shift availability, notice period and joining timeline",
  },
  {
    label: "High-volume concurrency",
    value: "Parallel outbound screens for mass BPO hiring",
  },
] as const;

export const BPO_VOICE_WORKFLOW_STAGES = [
  {
    stage: "01",
    title: "Define the BPO hiring requirement",
    detail:
      "Document the role, work location, shift expectations, language needs and approved candidate information.",
  },
  {
    stage: "02",
    title: "Prepare the screening conversation",
    detail:
      "Create a concise set of Hindi/English questions covering communication, shifts, notice period and interest.",
  },
  {
    stage: "03",
    title: "Review contact permissions",
    detail:
      "Confirm the organization has an appropriate basis for contacting candidates.",
  },
  {
    stage: "04",
    title: "Run high-volume AI voice screens",
    detail:
      "AI voice agents call candidates 24/7, explain the opportunity and collect structured responses.",
  },
  {
    stage: "05",
    title: "Organize candidate outcomes",
    detail:
      "Distinguish interested candidates, clarification requests, unavailable applicants and opt-outs — with full transcripts.",
  },
  {
    stage: "06",
    title: "Escalate to recruiters",
    detail:
      "Recruiters stay in charge: review scores, transcripts and shortlists before interview decisions.",
  },
  {
    stage: "07",
    title: "Support interview follow-up",
    detail:
      "Where supported, coordinate reminders or scheduling-related communication after shortlisting.",
  },
] as const;

export const BPO_VOICE_SCREENING_QUESTIONS = [
  "Does the candidate communicate clearly in Hindi and/or English?",
  "Are they interested in the BPO / customer support opportunity?",
  "Is the work location suitable?",
  "Can they work the required shifts?",
  "What is their notice period / joining timeline?",
  "Are they available for the next recruitment stage?",
] as const;

export const BPO_VOICE_INTERNAL_LINKS = [
  { label: "AI Voice Recruiter", href: "/ai-voice-recruiter" },
  { label: "BPO Recruitment Solutions", href: "/solutions/bpo-recruitment" },
  { label: "Voice AI Infrastructure", href: "/platform/voice-ai" },
  ...p0VoiceLinksExcluding(AI_VOICE_BPO_RECRUITMENT_PATH)
    .filter((link) => !["/ai-voice-recruiter", "/platform/voice-ai"].includes(link.href))
    .slice(0, 3)
    .map((link) => ({ label: link.label, href: link.href })),
] as const;

export const AI_VOICE_BPO_RECRUITMENT_FAQS = [
  {
    question: "How can AI voice screening help BPO recruitment?",
    answer:
      "Huntlo's AI voice agents screen BPO candidates 24/7 in Hindi, English and regional languages — checking communication skills, shift availability, notice period and interest — then shortlist with full transcripts for recruiters.",
  },
  {
    question: "Can AI calling screen candidates for customer support roles?",
    answer:
      "Yes for structured first-round screens. It collects responses to approved job-related questions. Human recruiters remain responsible for evaluation and hiring decisions.",
  },
  {
    question: "Can AI voice support shift-based high-volume hiring?",
    answer:
      "Yes. Screening conversations ask about shift fit and joining timelines, and concurrent outbound calling supports high-volume BPO hiring workflows.",
  },
  {
    question: "Does AI voice recruitment replace BPO recruiters?",
    answer:
      "No. Huntlo supports repetitive screening communication while recruiters stay in charge of assessment, relationships and hiring decisions.",
  },
] as const;
