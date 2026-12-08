import type { Metadata } from "next";

import type { ScreeningWorkflowConfig } from "@/lib/agents/screeningWorkflowTypes";
import { isIndexableCapability, type CapabilityStatus } from "@/lib/agents/types";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const JOINING_CONFIRMATION_PATH = "/solutions/joining-confirmation";

/** P0 commercial page — indexed for AI voice joining confirmation. */
export const JOINING_CONFIRMATION_CAPABILITY_STATUS: CapabilityStatus = "live";

export const JOINING_CONFIRMATION_SEO = {
  title: "AI Voice Joining Confirmation Calls | Huntlo",
  description:
    "Huntlo's AI voice agents call candidates to confirm joining dates, documents and readiness, reducing no-shows and last-minute drop-offs with transcripts and follow-ups.",
} as const;

export function joiningConfirmationMetadata(): Metadata {
  const base = buildPageMetadata({
    title: JOINING_CONFIRMATION_SEO.title,
    description: JOINING_CONFIRMATION_SEO.description,
    ogImage: OG_IMAGES.joiningConfirmation,
    ogImageAlt: "AI Voice Calls for Joining Confirmation — Huntlo",
    path: JOINING_CONFIRMATION_PATH,
  });

  const indexable = isIndexableCapability(JOINING_CONFIRMATION_CAPABILITY_STATUS);

  return {
    ...base,
    robots: {
      index: indexable,
      follow: indexable,
    },
  };
}

export function joiningConfirmationPageUrl(): string {
  return absoluteUrl(JOINING_CONFIRMATION_PATH);
}

export const JOINING_CONFIRMATION: ScreeningWorkflowConfig = {
  path: JOINING_CONFIRMATION_PATH,
  capabilityStatus: JOINING_CONFIRMATION_CAPABILITY_STATUS,
  seo: JOINING_CONFIRMATION_SEO,
  breadcrumbs: [
    { name: "Home", href: "/" },
    { name: "Solutions", href: "/solutions/ai-onboarding-agents" },
    { name: "Joining Confirmation", href: JOINING_CONFIRMATION_PATH },
  ],
  hero: {
    h1: "AI Voice Calls for Joining Confirmation",
    answerFirst:
      "Huntlo's AI voice agents call candidates to confirm joining dates, documents and readiness — reducing no-shows and last-minute drop-offs with transcripts and follow-ups, while recruiters and HR stay in charge.",
    primaryCta: { label: "Explore the Voice Workflow", href: "#workflow" },
    secondaryCta: { label: "Book a Demo" },
    capabilityLabel: "AI voice joining confirmation",
  },
  why: {
    id: "why-workflow",
    h2: "Why do joining confirmation calls need voice AI?",
    answerFirst:
      "Forms and WhatsApp reminders alone still leave ghosting risk. Purpose-built AI voice confirmation calls ask about start date, documents and readiness, capture transcripts and flag exceptions so teams reduce no-shows without more manual dialing.",
    paragraphs: [
      "Offer-accepted candidates still drop off when nobody confirms Day 1 details by phone. Manual dial lists do not scale; silence on chat is not confirmation.",
      "Huntlo leads with the voice call workflow: AI agents place confirmation calls, verify joining intent and document readiness, then route unclear answers to HR.",
      "The outcome is fewer no-shows and last-minute drop-offs — with recruiters and HR reviewing transcripts before acting.",
    ],
    notice:
      "Voice-first joining confirmation.",
  },
  how: {
    id: "workflow",
    h2: "How does an AI voice joining confirmation call work?",
    answerFirst:
      "Start with an approved cohort, place a purpose-specific voice call covering joining date, documents and readiness, record the transcript, then hand exceptions to HR. Prefer statuses such as “needs review” over invented certainty.",
    steps: [
      {
        title: "Select the joining cohort",
        body: "Confirm an appropriate legal basis and load offer-accepted candidates due to join.",
      },
      {
        title: "Place the AI voice confirmation call",
        body: "The agent confirms timing, joining date, documents and unresolved readiness questions — not a form or chat blast.",
      },
      {
        title: "Capture transcripts and intent",
        body: "Record what the candidate said, including blockers that often lead to no-shows or ghosting.",
      },
      {
        title: "Hand off to HR review",
        body: "Recruiters and HR stay in charge: review transcripts, resolve exceptions and stop outreach on opt-outs.",
      },
    ],
    interfaceNote:
      'The joining confirmation interface shows an offer-to-day-one timeline. A status such as "needs review" is more useful than invented certainty.',
    verificationNote:
      "Integrations, languages and automated actions should be confirmed in demo for your stack.",
  },
  example: {
    id: "operational-example",
    h2: "What does a confirmation call flow look like?",
    answerFirst:
      "An operator selects tomorrow’s joiners, launches AI voice confirmation calls, reviews transcripts for intent and document blockers, then assigns HR follow-ups — cutting no-shows without another manual dial marathon.",
    paragraphs: [
      "Select the cohort of offer-accepted candidates approaching Day 1.",
      "AI voice agents call each person, confirm joining date and document readiness, and capture open questions.",
      "If intent is clear, the status updates; if blockers appear, HR receives a reviewable transcript.",
      "Wrong numbers and opt-outs stop outreach per policy — reducing wasted follow-ups that usually end in ghosting.",
      "Teams measure fewer no-shows, not just dial volume.",
    ],
    notice:
      "Sample voice confirmation workflow.",
  },
  useful: {
    id: "useful-results",
    h2: "What makes the result useful to a team?",
    answerFirst:
      "Useful output shows the conversation objective, relevant responses, unresolved points, last contact and assigned action. Reviewers must open evidence, correct summaries and measure completed handoffs — not dials, transcripts or sentiment alone.",
    points: [
      "The output should show the conversation objective, relevant responses, unresolved points, last contact and assigned action.",
      "A reviewer must be able to open supporting evidence and correct an inaccurate summary.",
      "Compare completed workflows, answer quality, follow-up time and human override rates.",
      "Do not treat dialled calls, generated transcripts or positive sentiment as business outcomes by themselves.",
      "In joining-intent checks, value comes when an authorised person can move the process forward without asking the same questions again.",
    ],
  },
  trust: {
    id: "trust",
    h2: "How do you maintain trust and accountability?",
    answerFirst:
      "A joining-intent confirmation is not proof that the person attended. Explain purpose, respect opt-outs, restrict access, set retention, enable corrections and keep human escalation visible — including separating confidential feedback from hiring decisions.",
    points: [
      "A joining-intent confirmation is not proof that the person attended.",
      "Explain the purpose of contact and respect opt-outs. Restrict personal information to people who need it, set retention periods and provide a correction route.",
      "Test the experience with interruptions, noisy environments, unclear answers and different communication styles.",
      "Human escalation should be visible and easy to request.",
      "Sensitive information must not be reused across unrelated purposes simply because a shared platform can technically store it.",
      "In particular, confidential employee feedback should remain separate from individual hiring or rehire decisions.",
    ],
  },
  useCases: {
    title: "Focused scenarios for joining-intent checks.",
    intro:
      "Purpose-specific joining confirmation — not a claim of universal automation.",
    items: [
      {
        title: "Tomorrow’s joiner picture",
        body: "Help site managers see who still plans to join without treating silence as attendance.",
      },
      {
        title: "Intent with conditions",
        body: "Record continued interest alongside blockers so an owner can resolve them once.",
      },
      {
        title: "Exception routing",
        body: "Send unclear answers to HR exception handling instead of inventing certainty.",
      },
      {
        title: "Opt-out discipline",
        body: "Stop outreach when a number is wrong or the person declines, and keep the status reviewable.",
      },
    ],
  },
  industryContext: {
    title: "Industry context",
    body: "Joining-intent checks are common in multi-site operations, high-volume hiring and frontline workforce planning — where conversation volume creates recording and handoff work, not just dialing work.",
  },
  limitationNotice: {
    title: "Limitations and product truth",
    items: [
      "Product workflow overview.",
      "No automatic employment decisions from unreviewed AI responses.",
      "Integrations, languages and automated actions require verification before deployment claims.",
      `Capability status: ${JOINING_CONFIRMATION_CAPABILITY_STATUS}. Indexation follows product approval.`,
    ],
  },
  faqs: [
    {
      question: "What is joining confirmation?",
      answer:
        "It is a purpose-built conversational workflow for joining-intent checks, designed to collect relevant answers and route an accountable next action. Confirm actual product availability before publication.",
    },
    {
      question: "Does the agent make employment decisions?",
      answer:
        "No final employment decision should be delegated to an unreviewed AI response. Responsible teams approve criteria and retain human oversight.",
    },
    {
      question: "What happens when somebody does not answer?",
      answer:
        "Record the attempt, follow permitted retry rules and retain an unresolved status. Silence is not a rejection, acceptance or proof of attendance.",
    },
    {
      question: "Can it connect to an ATS, HRIS or calendar?",
      answer:
        "Integration scope depends on the employer's systems and Huntlo's verified connectors. Do not assume a specific integration is available.",
    },
    {
      question: "How should success be measured?",
      answer:
        "Measure completed, verified workflow outcomes, quality of handoff, exceptions resolved and the experience of the people contacted.",
    },
  ],
  finalCta: {
    headline:
      "Make joining-intent checks more consistent and easier to act on.",
    subhead: "Book a Huntlo workflow discussion.",
  },
  relatedLinks: [
    { label: "AI Onboarding Agents", href: "/solutions/ai-onboarding-agents" },
    {
      label: "Pre-Joining Follow-ups",
      href: "/solutions/pre-joining-follow-ups",
    },
    {
      label: "Day 1 Readiness",
      href: "/solutions/day-1-readiness",
    },
  ],
  sampleTranscript: [
    {
      speaker: "Agent",
      text: "Hi, this is a Huntlo call about your planned start tomorrow. Is now a convenient time?",
    },
    {
      speaker: "Candidate",
      text: "Yes — I am still planning to join, but I need the gate number confirmed.",
    },
    {
      speaker: "Agent",
      text: "Thanks. Can you confirm you still intend to join at the agreed site and start time?",
    },
    {
      speaker: "Candidate",
      text: "Yes, same site and morning shift — just waiting on the gate details.",
    },
    {
      speaker: "Agent",
      text: "Understood. HR will review this and follow up on the gate number. You can ask to speak with a person anytime.",
    },
  ],
  sampleRubric: [
    { criterion: "Joining intent", value: "Still plans to join", status: "recorded" },
    { criterion: "Site & shift", value: "Same site, morning", status: "recorded" },
    {
      criterion: "Gate details",
      value: "Needs owner reply",
      status: "uncertain",
    },
    { criterion: "Overall status", value: "Needs review", status: "review" },
  ],
  demoVariant: "offer-timeline",
  journeyStages: [
    {
      label: "Offer accepted",
      detail: "Contact approved",
      state: "done",
    },
    {
      label: "Cohort selected",
      detail: "Tomorrow’s joiners",
      state: "done",
    },
    {
      label: "Intent check",
      detail: "Time confirmed",
      state: "done",
    },
    {
      label: "Open point",
      detail: "Gate number",
      state: "active",
    },
    {
      label: "HR review",
      detail: "Needs review",
      state: "pending",
    },
    {
      label: "Day one",
      detail: "Owner assigned",
      state: "pending",
    },
  ],
  actionQueue: [
    {
      title: "Confirm joining intent for morning shift",
      owner: "Site manager",
      status: "needs_review",
    },
    {
      title: "Share gate number and entry instructions",
      owner: "Site admin",
      status: "assigned",
    },
    {
      title: "Stop outreach if candidate opts out",
      owner: "Policy",
      status: "stopped",
    },
  ],
  demoTitle: "Huntlo Joining Confirmation",
  demoSubtitle: "Offer-to-day-one timeline — silent simulation",
  demoFooter: "Huntlo Voice AI · Joining-intent checks",
  aiAskTopic: "Huntlo Joining Confirmation voice workflow",
  aiAskPrompt: `What is Huntlo Joining Confirmation on ${JOINING_CONFIRMATION_PATH} (https://www.huntlo.ai${JOINING_CONFIRMATION_PATH})? How does a joining-intent checks voice workflow collect answers and route a human-reviewed next action?`,
};
