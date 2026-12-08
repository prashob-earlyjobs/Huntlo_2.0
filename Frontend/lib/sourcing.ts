import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const SOURCING_PATH = "/sourcing";

export const SOURCING_SEO = {
  title: "AI Candidate Sourcing in Plain Language | Huntlo",
  description:
    "Describe the role in plain language and Huntlo searches 50+ platforms, ranks matches and hands them straight to AI voice calls for screening. No Boolean needed.",
} as const;

export function sourcingMetadata() {
  return buildPageMetadata({
    title: SOURCING_SEO.title,
    description: SOURCING_SEO.description,
    ogImage: OG_IMAGES.sourcing,
    ogImageAlt: "AI Candidate Sourcing in Plain Language — Huntlo",
    path: SOURCING_PATH,
  });
}

export const SOURCING_GEO = {
  askTopic: "Huntlo AI Sourcing",
  askPrompt:
    "What is Huntlo AI Sourcing on /sourcing (https://www.huntlo.ai/sourcing)? How does AI candidate sourcing, match scoring, and People Scout help hiring teams find and rank talent?",
} as const;

export const SOURCING_SOFTWARE = {
  name: "Huntlo AI Sourcing",
  description:
    "Describe the role in plain language and Huntlo searches 50+ platforms, ranks matches and hands them straight to AI voice calls for screening. No Boolean needed.",
  featureList: [
    "Natural-Language Search",
    "AI Match Scoring",
    "Source to Voice Call",
    "Candidate Pools",
    "People Scout Lookup",
    "Profile Enrichment",
  ],
} as const;

export const SOURCING_FEATURES = [
  {
    title: "Natural-Language Search",
    description:
      "No Boolean logic needed. Tell the AI what you need and get instant results.",
    icon: "chat",
  },
  {
    title: "AI Match Scoring",
    description:
      "Candidates are automatically ranked by relevance so you see the best fits first.",
    icon: "speed",
  },
  {
    title: "Enriched Profiles",
    description:
      "Work history, skills, education, and verified contact details when available.",
    icon: "badge",
  },
  {
    title: "Talent Pools",
    description:
      "Save promising candidates into organized pools and share them across your team.",
    icon: "folder_shared",
  },
  {
    title: "People Scout",
    description:
      "Enter an email or LinkedIn URL and Huntlo fetches that profile instantly.",
    icon: "person_search",
  },
] as const;

export const SOURCING_WORKFLOW = [
  {
    title: "Source",
    description: "Describe the hire in plain language — or upload a job description. No Boolean needed.",
  },
  {
    title: "Call",
    description: "Hand ranked matches straight to AI voice screening calls in Hindi, English or regional languages.",
  },
  {
    title: "Shortlist",
    description: "Review transcripts and scores, then keep the shortlist moving with recruiters in charge.",
  },
] as const;

export const SOURCING_INTERNAL_LINKS = [
  { label: "AI Voice Recruiter", href: "/ai-voice-recruiter", note: "Source → call → shortlist" },
  { label: "Voice AI Infrastructure", href: "/platform/voice-ai", note: "Calling & transcripts" },
  { label: "AI Voice Interviews", href: "/capabilities/ai-voice-interviews", note: "Screen after sourcing" },
  { label: "Candidate Outreach", href: "/candidate-outreach", note: "Voice, WhatsApp & email" },
] as const;

export const SOURCING_FAQS = [
  {
    question: "How does AI candidate sourcing work?",
    answer:
      "You describe the role in plain language, and Huntlo searches 50+ platforms to find and rank relevant candidates, then hands strong matches to AI voice calls for screening — recruiters stay in charge of who advances.",
  },
  {
    question: "Can I filter search results?",
    answer:
      "Yes – apply filters (location, skills, company, etc.) to narrow down matches, and save them for later.",
  },
  {
    question: "What is People Scout?",
    answer:
      "People Scout is a lookup feature: if you know a candidate's email or profile URL, Huntlo retrieves that profile instantly.",
  },
  {
    question: "How does sourcing connect to voice screening?",
    answer:
      "Sourced shortlists can trigger AI voice or WhatsApp outreach in the same flow, so candidates get a call with transcripts — not just a saved profile.",
  },
] as const;

export const SOURCING_KEYWORDS = {
  primary: [
    "AI candidate sourcing",
    "talent discovery platform",
    "candidate matching AI",
    "AI candidate search",
  ],
  secondary: [
    "candidate scoring",
    "talent pools",
    "natural language recruiting",
    "AI hiring solution",
  ],
} as const;
