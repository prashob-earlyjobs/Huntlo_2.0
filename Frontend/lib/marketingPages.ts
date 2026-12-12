import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const MARKETING_PAGES = {
  about: {
    path: "/about",
    eyebrow: "Company",
    title: "About Huntlo: Voice AI for Hiring, Built in India",
    description:
      "Huntlo builds AI voice agents for hiring, onboarding and retention. Built in Bangalore by the team behind EarlyJobs, for agencies, enterprises and GCCs.",
    ogImage: OG_IMAGES.aboutVoice,
  },
  careers: {
    path: "/careers",
    eyebrow: "Company",
    title: "Careers at Huntlo",
    description:
      "Join the team building recruiting infrastructure for the AI era — sourcing, engagement, and hiring automation.",
    ogImage: OG_IMAGES.careers,
  },
  contact: {
    path: "/contact",
    eyebrow: "Company",
    title: "Contact Huntlo: Sales, Support & Partnerships",
    description:
      "Talk to Huntlo about AI voice agents for hiring and HR, demos, partnerships or support. Our team in Bangalore usually replies within one business day.",
    ogImage: OG_IMAGES.contactVoice,
    useTitleAsIs: true,
  },
  faqs: {
    path: "/faqs",
    eyebrow: "Support",
    title: "Frequently Asked Questions About Huntlo AI Recruiting OS",
    description:
      "Find answers about Huntlo's AI recruiting platform, candidate sourcing, outreach automation, screening, interviews, integrations, pricing, security, and implementation.",
    ogImage: OG_IMAGES.faqs,
  },
  documentation: {
    path: "/docs",
    eyebrow: "Resources",
    title: "Huntlo Docs: Voice Agents, Integrations & API",
    description:
      "Product documentation for Huntlo: set up AI voice agents, call flows, telephony, ATS integrations, sourcing, outreach and workspace admin.",
    ogImage: OG_IMAGES.documentation,
    robots: { index: false, follow: true },
    useTitleAsIs: true,
  },
  resources: {
    path: "/resources",
    eyebrow: "Huntlo · Resources",
    title: "Resources: Voice AI Hiring Guides & Tools | Huntlo",
    description:
      "Guides, research, calculators and comparisons on voice AI in hiring, recruiting automation and HR workflows, for TA and HR leaders.",
    ogImage: OG_IMAGES.resourcesAiHiring,
  },
  solutions: {
    path: "/solutions",
    eyebrow: "Solutions",
    title: "Agentic AI Hiring Infrastructure — Solutions by Team",
    description:
      "Huntlo AI is an Agentic AI Hiring Infrastructure built for every type of hiring team. Explore solutions for staffing agencies, recruitment firms, executive search, startups, enterprise hiring, and Global Capability Centers (GCCs).",
    ogImage: OG_IMAGES.solutions,
  },
  platform: {
    path: "/platform",
    eyebrow: "Platform",
    title: "The Huntlo platform",
    description:
      "Source candidates, run multi-channel outreach, and manage hiring workflows in one AI-native recruiting OS.",
    ogImage: OG_IMAGES.platform,
  },
  aiHiringInfrastructure: {
    path: "/ai-hiring-infrastructure",
    eyebrow: "Category",
    title: "AI Hiring Infrastructure Built on Voice Agents",
    description:
      "Huntlo is AI hiring infrastructure: voice agents, candidate intelligence and workflows that run screening, scheduling and follow-ups at any volume.",
    ogImage: OG_IMAGES.aiHiringInfrastructure,
  },
  hiringOs: {
    path: "/hiring-os",
    eyebrow: "Category",
    title: "Hiring OS: One System for Human + AI Hiring | Huntlo",
    description:
      "Huntlo's hiring OS connects AI voice agents, sourcing, screening and workflows with recruiters approving every decision. Replace tool sprawl with one system.",
    ogImage: OG_IMAGES.hiringOs,
  },
  agenticHiring: {
    path: "/agentic-hiring",
    eyebrow: "Category",
    title: "Agentic Hiring: AI Agents + Recruiters Together | Huntlo",
    description:
      "Agentic hiring lets AI agents call, screen and schedule candidates while recruiters make the decisions. See how Huntlo puts it to work in voice-first hiring.",
    ogImage: OG_IMAGES.agenticHiring,
  },
  hiringWorkflows: {
    path: "/hiring-workflows",
    eyebrow: "Category",
    title: "Intelligent Hiring Workflows",
    description:
      "Hiring workflows that connect voice screening, scheduling and follow-ups, with recruiters approving every decision.",
    ogImage: OG_IMAGES.platform,
  },
  workflowOrchestration: {
    path: "/workflow-orchestration",
    eyebrow: "Category",
    title: "Hiring Workflow Orchestration",
    description:
      "Connect people, conversations, workflows and outcomes so voice hiring stages stay coordinated, with recruiters in charge.",
    ogImage: OG_IMAGES.platform,
  },
  candidateOrchestration: {
    path: "/candidate-orchestration",
    eyebrow: "Category",
    title: "Candidate Orchestration",
    description:
      "Keep candidate conversations, follow-ups and hiring momentum connected, with recruiters reviewing every next step.",
    ogImage: OG_IMAGES.platform,
  },
  talentPipeline: {
    path: "/talent-pipeline",
    eyebrow: "Category",
    title: "Talent Pipeline",
    description:
      "Keep talent relationships, candidate intent and hiring momentum visible for recruiters working across voice hiring stages.",
    ogImage: OG_IMAGES.platform,
  },
  talentOperations: {
    path: "/talent-operations",
    eyebrow: "Category",
    title: "Talent Operations Automation for HR Teams | Huntlo",
    description:
      "Scale talent operations without adding headcount: AI voice agents handle screening, scheduling and follow-up calls while TA ops keeps visibility and control.",
    ogImage: OG_IMAGES.talentOperations,
  },
  recruitmentOperations: {
    path: "/recruitment-operations",
    eyebrow: "Category",
    title: "Recruitment Operations Automation",
    description:
      "Run recruitment operations on autopilot: AI voice calls, scheduling, reminders and status updates across every requisition, with reports for TA leaders.",
    ogImage: OG_IMAGES.recruitmentOperations,
  },
  candidateSourcing: {
    path: "/candidate-sourcing",
    eyebrow: "Category",
    title: "AI Candidate Sourcing with Instant Voice Outreach",
    description:
      "Source candidates across platforms and immediately trigger AI voice or WhatsApp outreach so interest is confirmed before a recruiter steps in.",
    ogImage: OG_IMAGES.platform,
  },
  talentDiscovery: {
    path: "/talent-discovery",
    eyebrow: "Category",
    title: "Talent Discovery",
    description:
      "Help recruiting teams understand who matters and when conversations should begin, before voice outreach starts.",
    ogImage: OG_IMAGES.platform,
  },
  talentIntelligence: {
    path: "/talent-intelligence",
    eyebrow: "Category",
    title: "Talent Intelligence",
    description:
      "Help organizations understand talent signals, candidate context and hiring priorities, with recruiters making the decisions.",
    ogImage: OG_IMAGES.platform,
  },
  candidateIntelligence: {
    path: "/candidate-intelligence",
    eyebrow: "Category",
    title: "Candidate Intelligence",
    description:
      "Turn candidate context, including AI voice call signals, into structured information recruiters can review.",
    ogImage: OG_IMAGES.platform,
  },
  candidateEngagement: {
    path: "/candidate-engagement",
    eyebrow: "Category",
    title: "Candidate Engagement",
    description:
      "Keep candidate conversations and follow-ups connected so recruiters can continue relationships after the first outreach.",
    ogImage: OG_IMAGES.platform,
  },
  outreachEngine: {
    path: "/outreach-engine",
    eyebrow: "Category",
    title: "Outreach Engine",
    description:
      "Start candidate conversations with context, timing and response tracking, including voice follow-up where teams use it.",
    ogImage: OG_IMAGES.platform,
  },
  emailOutreach: {
    path: "/email-outreach",
    eyebrow: "Category",
    title: "Email Outreach",
    description:
      "Start candidate conversations from intent and timing, then keep recruiters in charge of who advances.",
    ogImage: OG_IMAGES.platform,
  },
  whatsappRecruiting: {
    path: "/whatsapp-recruiting",
    eyebrow: "Category",
    title: "WhatsApp Recruiting Automation for India",
    description:
      "Screen, schedule and follow up with candidates on WhatsApp, and switch to an AI voice call when they don't reply. Built for high-volume hiring in India.",
    ogImage: OG_IMAGES.whatsappRecruiting,
  },
  screeningEngine: {
    path: "/screening-engine",
    eyebrow: "Category",
    title: "Screening Engine",
    description:
      "Support hiring decisions with candidate context from screening, including AI voice screens that recruiters review.",
    ogImage: OG_IMAGES.platform,
  },
  assessmentEngine: {
    path: "/assessment-engine",
    eyebrow: "Category",
    title: "Assessment Engine",
    description:
      "Help organizations review candidate capabilities alongside screening evidence, with recruiters making hiring decisions.",
    ogImage: OG_IMAGES.platform,
  },
  interviewOrchestration: {
    path: "/interview-orchestration",
    eyebrow: "Category",
    title: "Interview Orchestration",
    description:
      "Coordinate interview context, interviewer insights and outcomes so recruiters can make hiring decisions with the full record.",
    ogImage: OG_IMAGES.platform,
  },
  interviewScheduling: {
    path: "/interview-scheduling",
    eyebrow: "Category",
    title: "AI Interview Scheduling by Voice Call",
    description:
      "Huntlo's AI calls candidates to confirm slots, books interviews in your calendar, sends reminders and reschedules no-shows automatically.",
    ogImage: OG_IMAGES.interviewScheduling,
  },
  followUpAutomation: {
    path: "/follow-up-automation",
    eyebrow: "Category",
    title: "Candidate Follow-Up Automation with AI Calls",
    description:
      "Automate candidate follow-ups with AI voice calls, WhatsApp and email so no applicant goes quiet between screening, interview and joining.",
    ogImage: OG_IMAGES.followUpAutomation,
  },
  aiRecruitingAgent: {
    path: "/ai-recruiting-agent",
    eyebrow: "Category",
    title: "AI Recruiting Agent That Calls and Screens",
    description:
      "Huntlo's AI recruiting agent calls applicants, screens them by voice, books interviews and follows up, then hands qualified candidates to your recruiters.",
    ogImage: OG_IMAGES.aiRecruitingAgent,
  },
  aiSourcingAgent: {
    path: "/ai-sourcing-agent",
    eyebrow: "Category",
    title: "AI Sourcing Agent",
    description:
      "Help recruiting teams discover candidates from talent signals and context, then move relevant profiles toward outreach.",
    ogImage: OG_IMAGES.platform,
  },
  aiOutreachAgent: {
    path: "/ai-outreach-agent",
    eyebrow: "Category",
    title: "AI Outreach Agent",
    description:
      "Help recruiting teams start candidate conversations with context, timing and response tracking, while recruiters stay in control.",
    ogImage: OG_IMAGES.platform,
  },
  aiScreeningAgent: {
    path: "/ai-screening-agent",
    eyebrow: "Category",
    title: "AI Screening Agent: Voice Interviews at Scale",
    description:
      "Huntlo's AI screening agent runs voice interviews with every applicant, asks role-specific questions, scores answers and flags who to advance.",
    ogImage: OG_IMAGES.aiScreeningAgent,
  },
  aiInterviewAgent: {
    path: "/ai-interview-agent",
    eyebrow: "Category",
    title: "AI Interview Agent for First-Round Voice Interviews",
    description:
      "Run first-round interviews with an AI voice agent that asks structured questions, follows up naturally and delivers scores and transcripts to recruiters.",
    ogImage: OG_IMAGES.aiInterviewAgent,
  },
  aiSchedulingAgent: {
    path: "/ai-scheduling-agent",
    eyebrow: "Category",
    title: "AI Scheduling Agent for Interviews",
    description:
      "Automated interview scheduling with AI voice confirmations and reminders across time zones and panels.",
    ogImage: OG_IMAGES.aiSchedulingAgent,
  },
  recruitingAgents: {
    path: "/recruiting-agents",
    eyebrow: "Category",
    title: "AI Recruiting Agents: Voice, Sourcing, Scheduling",
    description:
      "Meet Huntlo's AI recruiting agents for sourcing, voice screening, interviews, scheduling and follow-ups, each working under recruiter-set rules.",
    ogImage: OG_IMAGES.recruitingAgents,
  },
  huntlo360: {
    path: "/huntlo360",
    eyebrow: "Product",
    title: "Huntlo360: Voice-First Hiring Operating System",
    description:
      "Huntlo360 is the AI native hiring OS that connects voice agents, sourcing, screening and workflows with recruiters approving every decision.",
    ogImage: OG_IMAGES.huntlo360,
  },
  gccRecruitmentSoftware: {
    path: "/gcc-recruitment-software",
    eyebrow: "Solutions",
    title: "GCC Recruitment Software with AI Voice Screening",
    description:
      "Build GCC teams faster with AI sourcing, voice screening and governed workflows for engineering, data and operations roles.",
    ogImage: OG_IMAGES.gccRecruitmentSoftware,
  },
  gccHiringPlatform: {
    path: "/gcc-hiring-platform",
    eyebrow: "Solutions",
    title: "GCC Hiring Platform for Enterprise Teams",
    description:
      "One hiring platform for every GCC workflow: sourcing, voice screening, interviews and recruiter operations with enterprise governance.",
    ogImage: OG_IMAGES.platform,
  },
  aiRecruitingForGccs: {
    path: "/ai-recruiting-for-gccs",
    eyebrow: "Solutions",
    title: "AI Recruiting for GCCs: More Hires per Recruiter",
    description:
      "AI recruiting built for GCCs: voice screening, sourcing and scheduling agents that raise recruiter output without replacing recruiters.",
    ogImage: OG_IMAGES.platform,
  },
  gccTalentIntelligence: {
    path: "/gcc-talent-intelligence",
    eyebrow: "Solutions",
    title: "GCC Talent Intelligence Platform",
    description:
      "Talent intelligence for GCC hiring: skills supply, candidate intent, pipeline health and recruiter productivity in one view.",
    ogImage: OG_IMAGES.platform,
  },
  gccSourcingAutomation: {
    path: "/gcc-sourcing-automation",
    eyebrow: "Solutions",
    title: "GCC Sourcing Automation — AI Candidate Discovery Platform",
    description:
      "Automate candidate sourcing for Global Capability Centers with Huntlo. Discover talent faster, build intelligent talent pools, improve recruiter productivity, and reduce manual sourcing.",
    ogImage: OG_IMAGES.platform,
  },
  peopleScout: {
    path: "/people-scout",
    eyebrow: "Product",
    title: "People Scout — AI Talent Discovery Intelligence",
    description:
      "People Scout is AI-native Talent Discovery Intelligence for Human + AI hiring — continuously understanding talent signals, candidate context, and hiring intent before conversations begin.",
    ogImage: OG_IMAGES.platform,
  },
  vibeSourcing: {
    path: "/vibe-sourcing",
    eyebrow: "Category",
    title: "Vibe Sourcing — Intent Driven Talent Discovery",
    description:
      "Vibe Sourcing is Intent Driven Talent Discovery for Human + AI hiring — describe who would succeed, and Huntlo turns hiring intent into intelligence before searches begin.",
    ogImage: OG_IMAGES.platform,
  },
  pricing: {
    path: "/pricing",
    eyebrow: "Pricing",
    title: "Huntlo Pricing: AI Voice Agent Plans",
    description:
      "Start free for 7 days, then Growth from $99 a month or custom Enterprise plans for high-volume AI voice screening, scheduling and follow-up calls.",
    ogImage: OG_IMAGES.pricingVoice,
  },
  demo: {
    path: "/demo",
    eyebrow: "AI voice agent demo",
    title: "Watch the Huntlo Demo: AI Voice Agents in Action",
    description:
      "Hear a Huntlo AI voice agent screen a candidate, book an interview and log the outcome, then see sourcing and workflows in the same demo.",
    ogImage: OG_IMAGES.demoVoice,
  },
} as const;

export type MarketingPageKey = keyof typeof MARKETING_PAGES;

export function marketingPageMetadata(key: MarketingPageKey) {
  const page = MARKETING_PAGES[key];
  const rawTitle = page.title.trim();
  // Keep exact audit titles when useTitleAsIs is set, or when the title already includes a pipe.
  const title =
    ("useTitleAsIs" in page && page.useTitleAsIs) || /\|/.test(rawTitle)
      ? rawTitle
      : `${rawTitle} | Huntlo`;
  const base = buildPageMetadata({
    title,
    description: page.description,
    ogImage: page.ogImage,
    ogImageAlt: `${rawTitle} — Huntlo`,
    path: page.path,
  });
  if ("robots" in page && page.robots) {
    return { ...base, robots: page.robots };
  }
  return base;
}
