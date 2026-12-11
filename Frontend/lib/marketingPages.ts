import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const MARKETING_PAGES = {
  about: {
    path: "/about",
    eyebrow: "Company",
    title: "About Huntlo – Voice AI infrastructure.",
    description:
      "Huntlo builds AI voice agents that call, screen, schedule and follow up with candidates and employees, so recruiters stay in charge.",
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
    title: "Contact Huntlo | AI Voice Agents for Hiring",
    description:
      "Contact Huntlo to see AI voice agents for screening, scheduling and follow-ups. Book a demo or start a free trial.",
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
    title: "Huntlo Documentation | AI Voice Agents",
    description:
      "Product documentation for Huntlo: set up AI voice agents, call flows, telephony, ATS integrations, sourcing, outreach and workspace admin.",
    ogImage: OG_IMAGES.documentation,
    robots: { index: false, follow: true },
    useTitleAsIs: true,
  },
  resources: {
    path: "/resources",
    eyebrow: "Huntlo · Resources",
    title: "AI Hiring Resources & Guides | Huntlo",
    description:
      "Guides, research and resources on AI voice agents, agentic hiring and building modern recruitment operations.",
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
    title: "WhatsApp Recruiting with AI Voice Follow-ups",
    description:
      "Engage candidates on WhatsApp with AI voice call handoffs, timed follow-ups and reply tracking so no candidate drops off.",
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
    title: "AI Interview Scheduling with Voice Reminders",
    description:
      "Self-scheduling plus AI voice confirmation and reminder calls so interviews get booked and attended without back-and-forth.",
    ogImage: OG_IMAGES.interviewScheduling,
  },
  followUpAutomation: {
    path: "/follow-up-automation",
    eyebrow: "Category",
    title: "AI Follow-Up Automation with Voice Calls",
    description:
      "Automated AI voice calls, WhatsApp and email follow-ups that keep candidates moving and reduce drop-offs between stages.",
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
    title: "AI Screening Agent for Phone Screens",
    description:
      "Huntlo's AI screening agent calls applicants, asks role-specific questions, checks availability and pay, then scores and shortlists with transcripts.",
    ogImage: OG_IMAGES.aiScreeningAgent,
  },
  aiInterviewAgent: {
    path: "/ai-interview-agent",
    eyebrow: "Category",
    title: "AI Interview Agent for Scheduling & Reminders",
    description:
      "AI agents that schedule interviews, send voice reminders and collect feedback so recruiters stop chasing candidates.",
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
    title: "AI Recruiting Agents for Full Hiring Workflow",
    description:
      "Deploy AI agents that source, call, screen, schedule and follow up while recruiters stay in control of every decision.",
    ogImage: OG_IMAGES.recruitingAgents,
  },
  huntlo360: {
    path: "/huntlo360",
    eyebrow: "Product",
    title: "Huntlo360: AI Native Hiring Operating System",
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
    title: "GCC Hiring Platform — AI Hiring Platform for Enterprise GCCs",
    description:
      "Discover Huntlo's AI-powered GCC hiring platform. Unify sourcing, candidate engagement, interviews, recruiter workflows, and talent intelligence in one enterprise platform.",
    ogImage: OG_IMAGES.platform,
  },
  aiRecruitingForGccs: {
    path: "/ai-recruiting-for-gccs",
    eyebrow: "Solutions",
    title: "AI Recruiting Software for GCCs — Enterprise AI Hiring Platform",
    description:
      "Transform enterprise hiring with AI recruiting software built for GCCs. Automate sourcing, screening, candidate engagement, interviews, and recruiter workflows with Huntlo.",
    ogImage: OG_IMAGES.platform,
  },
  gccTalentIntelligence: {
    path: "/gcc-talent-intelligence",
    eyebrow: "Solutions",
    title: "GCC Talent Intelligence Platform — AI Talent Intelligence for Enterprise Hiring",
    description:
      "Transform hiring decisions with AI-powered talent intelligence. Discover skills, candidate intent, pipeline health, recruiter productivity, and workforce insights with Huntlo.",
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
    title: "Huntlo Pricing for AI Voice Agents",
    description:
      "Simple pricing for Huntlo AI voice agents. Start with a 7-day free trial. Call, screen and follow up at scale in Hindi, English and regional languages.",
    ogImage: OG_IMAGES.pricingVoice,
  },
  demo: {
    path: "/demo",
    eyebrow: "AI voice agent demo",
    title: "Book a Huntlo AI Voice Agent Demo | Huntlo",
    description:
      "See Huntlo's AI voice agents screen candidates in Hindi, English and regional languages. Book a demo and start a 7-day free trial.",
    ogImage: OG_IMAGES.demoVoice,
  },
} as const;

export type MarketingPageKey = keyof typeof MARKETING_PAGES;

export function marketingPageMetadata(key: MarketingPageKey) {
  const page = MARKETING_PAGES[key];
  const rawTitle = page.title.trim();
  // Keep exact audit titles that already include a pipe (e.g. "Huntlo Documentation | AI Voice Agents").
  const title = /\|/.test(rawTitle)
    ? rawTitle
    : `${rawTitle} | Huntlo`;
  const base = buildPageMetadata({
    title,
    description: page.description,
    ogImage: page.ogImage,
    path: page.path,
  });
  if ("robots" in page && page.robots) {
    return { ...base, robots: page.robots };
  }
  return base;
}
