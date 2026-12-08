import type { PlatformModuleConfig } from "@/lib/platform/moduleTypes";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";
import { V2_HOME_PATH } from "@/lib/v2Nav";

export const PLATFORM_AI_SOURCING_PATH = "/platform/ai-sourcing";

export const PLATFORM_AI_SOURCING_SEO = {
  title: "AI Sourcing That Starts the Conversation | Huntlo",
  description:
    "Find relevant profiles, build shortlists and trigger AI voice or WhatsApp outreach in the same flow, so sourced candidates get a call, not just a save.",
} as const;

export const PLATFORM_AI_SOURCING: PlatformModuleConfig = {
  path: PLATFORM_AI_SOURCING_PATH,
  seo: PLATFORM_AI_SOURCING_SEO,
  breadcrumbs: [
    { name: "Home", href: V2_HOME_PATH },
    { name: "Platform", href: "/platform" },
    { name: "AI Sourcing", href: PLATFORM_AI_SOURCING_PATH },
  ],
  eyebrow: "Huntlo · AI Sourcing",
  h1: "AI Sourcing That Starts the Conversation",
  heroBody:
    "Find relevant profiles, build shortlists and trigger AI voice or WhatsApp outreach in the same flow — so sourced candidates get a call in Hindi, English or regional languages, not just a save. Transcripts stay on one record and recruiters approve who advances.",
  heroPills: [
    { icon: "search", label: "Discover" },
    { icon: "users", label: "Shortlist" },
    { icon: "userCheck", label: "Call" },
  ],
  problemBody:
    "When role requirements, candidate discovery and outreach sit in different tools, talent teams spend more time reconstructing why a profile was shortlisted than moving the conversation forward. A clearer sourcing workflow keeps the search purpose, the evidence captured, and the next responsible action — including an AI voice call — visible.",
  answerH2: "What is AI Sourcing?",
  answerBody:
    "AI Sourcing finds relevant profiles, builds shortlists and starts the conversation with AI voice or WhatsApp outreach in the same flow, so every sourced candidate can move to a screening call with recruiter oversight.",
  answerNote:
    "Verified first-party sourcing context remains available on the AI Sourcing capability page. This module page focuses on the workflow from role definition to voice-ready engagement.",
  howStages: [
    {
      title: "Define role",
      source: "Open role requirements and must-haves",
      captured: "Search criteria and role context",
      owner: "Recruiter owns the brief",
    },
    {
      title: "Search",
      source: "Natural-language or filtered query",
      captured: "Candidate profile evidence for review",
      owner: "Recruiter reviews relevance",
    },
    {
      title: "Shortlist",
      source: "Reviewed profile set",
      captured: "Focused shortlist with notes",
      owner: "Recruiter decides who advances",
    },
    {
      title: "Call or engage",
      source: "Shortlisted candidates",
      captured: "AI voice or WhatsApp outreach with transcripts",
      owner: "Recruiter owns conversation follow-up",
    },
  ],
  productVariant: "sourcing",
  whoCards: [
    {
      icon: "building",
      title: "Recruitment agencies",
      body: "Move from client briefs to organised shortlists so desk recruiters can start outreach with clearer profile context.",
      href: "/ai-recruiting-staffing-agencies",
      linkLabel: "Staffing agency workflows",
    },
    {
      icon: "users",
      title: "Talent acquisition teams",
      body: "Connect role requirements to candidate discovery and engagement without inventing match scores or deployment claims.",
      href: "/sourcing",
      linkLabel: "AI Sourcing capability",
    },
    {
      icon: "factory",
      title: "Manufacturing hiring teams",
      body: "Organise discovery for plant and operations roles where sourcing and follow-up need a clear next owner.",
      href: "/us/ai-recruiting-automation-manufacturing",
      linkLabel: "Manufacturing recruiting page",
    },
  ],
  trustStatement: "“Looking for warehouse supervisors with night-shift experience in Pune.”",
  trustSuggestion: "Suggested shortlist focus: night-shift plant supervisors within the stated location.",
  trustDecision: "Recruiter approves the shortlist and chooses who receives outreach.",
  faqs: [
    {
      question: "What is AI Sourcing?",
      answer:
        "Find relevant profiles, build shortlists and trigger AI voice or WhatsApp outreach in the same flow, so sourced candidates get a call — not just a save — with recruiters approving every advance.",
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
    "Share your role volume, sourcing workflow or shortlist process and review verified product capabilities with the Huntlo team.",
  related: [
    { label: "AI Voice Recruiter", href: "/ai-voice-recruiter" },
    { label: "Voice AI Infrastructure", href: "/platform/voice-ai" },
    { label: "AI Voice Interviews", href: "/capabilities/ai-voice-interviews" },
    { label: "AI Sourcing (verified)", href: "/sourcing" },
  ],
  aboutName: "Huntlo AI Sourcing",
};

export function platformAiSourcingMetadata() {
  return buildPageMetadata({
    title: PLATFORM_AI_SOURCING_SEO.title,
    description: PLATFORM_AI_SOURCING_SEO.description,
    path: PLATFORM_AI_SOURCING_PATH,
    ogImage: OG_IMAGES.platformAiSourcing,
    ogImageAlt: "AI Sourcing That Starts the Conversation — Huntlo",
  });
}

export function platformAiSourcingPageUrl() {
  return absoluteUrl(PLATFORM_AI_SOURCING_PATH);
}
