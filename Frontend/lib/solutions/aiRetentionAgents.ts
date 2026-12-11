import { EMPLOYEE_PULSE_SURVEYS_PATH } from "@/lib/agents/employeePulseSurveys";
import type { PlatformModuleConfig } from "@/lib/platform/moduleTypes";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";
import { V2_HOME_PATH } from "@/lib/v2Nav";

export const AI_RETENTION_AGENTS_PATH = "/solutions/ai-retention-agents";

export const AI_RETENTION_AGENTS_SEO = {
  title: "AI Employee Retention & Check-In Calls | Huntlo",
  description:
    "AI voice check-ins at 30/60/90 days capture employee feedback, spot attrition risk early and route concerns to HR for a human follow-up.",
} as const;

export const AI_RETENTION_AGENTS: PlatformModuleConfig = {
  path: AI_RETENTION_AGENTS_PATH,
  seo: AI_RETENTION_AGENTS_SEO,
  breadcrumbs: [
    { name: "Home", href: V2_HOME_PATH },
    { name: "Solutions", href: "/solutions/ai-hiring-agents" },
    { name: "AI Retention Agents", href: AI_RETENTION_AGENTS_PATH },
  ],
  eyebrow: "Huntlo · AI Retention Agents",
  h1: "AI Retention Agents for Employee Check-ins",
  heroBody:
    "Huntlo AI employee retention uses AI employee check-in calls at 30/60/90 days to capture employee feedback, surface possible attrition risk early and route concerns to HR for a human follow-up. People teams stay in charge of every sensitive next step.",
  heroPills: [
    { icon: "headphones", label: "Check-in" },
    { icon: "clipboard", label: "Feedback" },
    { icon: "userCheck", label: "HR review" },
  ],
  problemBody:
    "When check-in replies, concern notes and follow-up owners sit in different tools, HR teams spend more time reconstructing what was said than deciding who should respond. Voice-based employee retention keeps the purpose of each check-in call, the feedback captured, and the next responsible action visible — without inventing performance metrics or promising that attrition will fall.",
  answerH2: "What is AI Retention Agents?",
  answerBody:
    "AI Retention Agents support AI employee retention through structured employee check-in calls. Huntlo can run 30/60/90-day voice check-ins, capture employee feedback, flag possible attrition risk for review, and route employee concerns to HR for a human follow-up.",
  answerNote:
    "This page focuses on structured check-ins, privacy notices and human review. It does not claim mood scoring, resignation prediction, or guaranteed attrition reduction.",
  howStages: [
    {
      title: "Check-in invitation",
      source: "Scheduled or manager-requested check-in",
      captured: "Invitation status and audience scope",
      owner: "HR confirms who may be invited",
    },
    {
      title: "Purpose / privacy notice",
      source: "Clear reason for the check-in",
      captured: "Notice shown before response",
      owner: "HR owns notice accuracy",
    },
    {
      title: "Response",
      source: "Employee feedback statement",
      captured: "Concern or update marked for review",
      owner: "Employee owns what they share",
    },
    {
      title: "Issue routing",
      source: "Response ready for triage",
      captured: "Suggested theme and queue destination",
      owner: "System surfaces; HR validates routing",
    },
    {
      title: "Human follow-up",
      source: "Routed concern awaiting action",
      captured: "Assigned reviewer and next step",
      owner: "Authorised HR reviewer owns follow-up",
    },
  ],
  productVariant: "retention",
  whoCards: [
    {
      icon: "users",
      title: "Retail frontline teams",
      body: "Support structured check-ins and frontline employee feedback where site concerns can be routed to authorised reviewers without inventing attrition forecasts.",
      href: "/in/ai-voice-retail-frontline-hiring",
      linkLabel: "Retail frontline page",
    },
    {
      icon: "headphones",
      title: "BPO operations",
      body: "Organise workforce feedback and follow-up ownership where sensitive concerns need clear human review.",
      href: "/in/ai-voice-bpo-recruitment",
      linkLabel: "BPO recruitment page",
    },
    {
      icon: "clipboard",
      title: "HR operations",
      body: "Keep privacy notices, feedback cards and reviewer queues distinct so consequential follow-ups stay accountable.",
      href: EMPLOYEE_PULSE_SURVEYS_PATH,
      linkLabel: "Employee pulse surveys",
    },
  ],
  trustStatement: "“The commute is longer than expected, but the shift timing works.”",
  trustSuggestion:
    "Suggested theme: commute concern · Suggested next step: route to authorised HR reviewer.",
  trustDecision: "HR reviewer confirms the concern note and schedules a human follow-up.",
  faqs: [
    {
      question: "What is AI Retention Agents?",
      answer:
        "AI Retention Agents support AI employee retention with structured employee check-in calls. Teams can hear concerns, capture feedback and route them to authorised HR reviewers, without pretending AI can predict resignations or guarantee attrition reduction.",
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
    "Share your check-in cadence, feedback routing or HR follow-up workflow and discuss verified product capabilities with the Huntlo team.",
  related: [
    { label: "AI Voice Recruiter", href: "/ai-voice-recruiter" },
    { label: "Huntlo Voice AI", href: "/platform/voice-ai" },
    { label: "AI Voice Interviews", href: "/capabilities/ai-voice-interviews" },
    { label: "Employee Pulse Surveys", href: EMPLOYEE_PULSE_SURVEYS_PATH },
    { label: "Employee Check-ins", href: "/solutions/employee-check-ins" },
  ],
  aboutName: "Huntlo AI Retention Agents",
};

export function aiRetentionAgentsMetadata() {
  return buildPageMetadata({
    title: AI_RETENTION_AGENTS_SEO.title,
    description: AI_RETENTION_AGENTS_SEO.description,
    path: AI_RETENTION_AGENTS_PATH,
    ogImage: OG_IMAGES.aiRetentionAgents,
    ogImageAlt:
      "AI employee retention visual with 30/60/90-day voice check-in calls, a voice waveform, and concerns routed to HR",
  });
}

export function aiRetentionAgentsPageUrl() {
  return absoluteUrl(AI_RETENTION_AGENTS_PATH);
}
