import type { CompareVsCompetitorContent } from "@/lib/compare/compareVsCompetitorTypes";
import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const LAST_REVIEWED = "10 December 2026";

function compareMetadata(title: string, description: string, path: string, ogImage: string, ogImageAlt: string) {
  return buildPageMetadata({
    title,
    description,
    path,
    ogImage,
    ogImageAlt,
  });
}

export const COMPARE_BOLNA_PATH = "/compare/bolna";
export const COMPARE_BOLNA_SEO = {
  title: "Bolna vs Huntlo | Voice AI Comparison",
  description:
    "Bolna alternative: Bolna is a voice toolkit; Huntlo is a hiring system for sourcing, scoring, handoffs, onboarding and retention calls.",
} as const;

export const COMPARE_BLUE_MACHINES_PATH = "/compare/blue-machines";
export const COMPARE_BLUE_MACHINES_SEO = {
  title: "Blue Machines vs Huntlo | HR Voice AI Comparison",
  description:
    "Blue Machines alternative for HR: Huntlo voice AI for hiring, onboarding and retention, with recruiter UI, ATS sync and analytics.",
} as const;

export const COMPARE_JIVIKA_PATH = "/compare/jivika";
export const COMPARE_JIVIKA_SEO = {
  title: "Jivika vs Huntlo | Frontline Hiring Comparison",
  description:
    "Jivika alternative for frontline hiring AI India: live voice workflows across screening, scheduling, joining and check-ins.",
} as const;

export const COMPARE_VAHAN_PATH = "/compare/vahan";
export const COMPARE_VAHAN_SEO = {
  title: "Vahan vs Huntlo | Candidate Pipeline Comparison",
  description:
    "Vahan alternative: Vahan supplies candidates; Huntlo runs voice hiring on pipelines employers and agencies already own.",
} as const;

export function compareBolnaMetadata() {
  return compareMetadata(
    COMPARE_BOLNA_SEO.title,
    COMPARE_BOLNA_SEO.description,
    COMPARE_BOLNA_PATH,
    OG_IMAGES.compareBolna,
    "Bolna vs Huntlo — Huntlo",
  );
}

export function compareBlueMachinesMetadata() {
  return compareMetadata(
    COMPARE_BLUE_MACHINES_SEO.title,
    COMPARE_BLUE_MACHINES_SEO.description,
    COMPARE_BLUE_MACHINES_PATH,
    OG_IMAGES.compareBlueMachines,
    "Blue Machines vs Huntlo — Huntlo",
  );
}

export function compareJivikaMetadata() {
  return compareMetadata(
    COMPARE_JIVIKA_SEO.title,
    COMPARE_JIVIKA_SEO.description,
    COMPARE_JIVIKA_PATH,
    OG_IMAGES.compareJivika,
    "Jivika vs Huntlo — Huntlo",
  );
}

export function compareVahanMetadata() {
  return compareMetadata(
    COMPARE_VAHAN_SEO.title,
    COMPARE_VAHAN_SEO.description,
    COMPARE_VAHAN_PATH,
    OG_IMAGES.compareVahan,
    "Vahan vs Huntlo — Huntlo",
  );
}

export const COMPARE_BOLNA: CompareVsCompetitorContent = {
  path: COMPARE_BOLNA_PATH,
  seo: {
    title: COMPARE_BOLNA_SEO.title,
    description: COMPARE_BOLNA_SEO.description,
    primaryKeyword: "Bolna alternative",
    supportingKeywords: [
      "Bolna vs Huntlo",
      "AI voice interviewer",
      "voice AI for staffing agencies",
      "AI recruitment calling",
    ],
  },
  breadcrumbs: [
    { name: "Home", href: "/" },
    { name: "Compare", href: "/compare" },
    { name: "Bolna vs Huntlo", href: COMPARE_BOLNA_PATH },
  ],
  hero: {
    eyebrow: "BOLNA VS HUNTLO",
    h1: "Bolna vs Huntlo",
    paragraphs: [
      "Bolna is a no-code voice AI agent platform with a recruitment vertical for screening, scheduling and fluency tests. It markets to agencies and RPOs.",
      "Huntlo is a hiring system. The useful comparison is the recruiting workflow around the call: sourcing, scoring rubrics, handoffs, onboarding and retention calls, and analytics — no prompt engineering needed.",
      "Use this page as a Bolna alternative brief for AI voice interviewer and AI recruitment calling evaluations.",
    ],
    primaryCta: "Explore Huntlo",
    primaryCtaHref: "/ai-voice-recruiter",
    secondaryCta: "Book a Demo",
    microcopy: "Compare voice tooling with a hiring workflow your recruiters can run.",
    huntloVisual: ["Sourcing", "Voice screen", "Score and handoff", "Recruiter review"],
    competitorVisual:
      "Bolna publicly describes a no-code voice AI platform for building calling agents, including a recruitment use case.",
    panelTitle: "Voice toolkit vs hiring system",
    panelSubtitle: "What happens around the call",
  },
  directAnswer: {
    h2: "What is the difference between Bolna and Huntlo?",
    intro: "Bolna is a voice toolkit; Huntlo is a hiring system.",
    differences: [
      {
        title: "Huntlo",
        body: "Huntlo positions the recruiting workflow around the call: sourcing, scoring rubrics, handoffs, onboarding and retention calls, analytics — no prompt engineering needed.",
      },
      {
        title: "Bolna",
        body: "Bolna is a no-code voice AI agent platform with a recruitment vertical covering screening, scheduling and fluency tests, marketed to agencies and RPOs.",
      },
    ],
    paragraphs: [
      "Bolna's public site describes AI calling agents, a recruitment agent for first-round screens, and usage billed per minute.",
      "Confirm current product scope, languages and commercial terms directly with each vendor.",
    ],
  },
  problem: {
    h2: "A screening call is only useful if the hiring workflow continues.",
    paragraphs: [
      "Staffing agencies and talent teams need more than a completed phone screen.",
      "They need sourced candidates, consistent scoring, recruiter handoff, and later onboarding or retention calls on the same hiring record.",
    ],
    cards: [
      { title: "Call completed", body: "A voice agent can finish a screen without moving the hiring workflow forward." },
      { title: "Scores need a rubric", body: "Recruiters need scoring they can review against the role, not a raw recording alone." },
      { title: "Handoff stays human", body: "Hiring decisions stay with recruiters after the call." },
    ],
  },
  productOverview: {
    h2: "How each product is positioned",
    huntlo: {
      title: "Huntlo",
      body: "Huntlo is voice AI infrastructure for hiring and HR: call, screen, schedule and follow up with candidates and employees in Hindi, English and regional languages, with recruiters in charge.",
    },
    competitor: {
      title: "Bolna",
      body: "Bolna publicly describes itself as a conversational voice AI platform for building AI calling agents, with recruitment among the industries it serves.",
    },
  },
  comparisonMatrix: {
    h2: "Bolna vs Huntlo comparison",
    columns: ["Capability", "Huntlo", "Bolna", "What to verify"],
    rows: [
      {
        capability: "Product type",
        huntlo: "Hiring system for voice workflows around recruiting",
        competitor: "No-code voice AI agent platform with a recruitment vertical",
        whatToVerify: "Whether your team needs a builder toolkit or a hiring workflow",
      },
      {
        capability: "Recruitment use",
        huntlo: "Sourcing, scoring rubrics, handoffs, onboarding and retention calls, analytics",
        competitor: "Screening, scheduling and fluency tests; marketed to agencies and RPOs",
        whatToVerify: "Which hiring stages sit on one candidate record",
      },
      {
        capability: "Setup",
        huntlo: "No prompt engineering needed for pre-built hiring workflows",
        competitor: "Public materials describe no-code builders, templates and APIs",
        whatToVerify: "How much configuration your recruiters must own",
      },
      {
        capability: "Languages",
        huntlo: "Hindi, English and regional languages",
        competitor: "Public site describes Hindi, Tamil, English and 22+ languages",
        whatToVerify: "Language coverage for your roles",
      },
    ],
  },
  workflowStory: {
    h2: "The recruiting workflow around the call",
    paragraphs: [
      "Huntlo connects sourcing to the voice screen, then scoring, recruiter handoff and later onboarding or retention calls.",
    ],
    steps: ["Source", "Call", "Score", "Handoff", "Onboard or follow up"],
  },
  whereHuntloFits: {
    h2: "Where Huntlo fits",
    cards: [
      {
        title: "Recruiting workflow around the call",
        body: "Sourcing, scoring rubrics, handoffs, onboarding and retention calls, analytics.",
      },
      {
        title: "Pre-built hiring workflows",
        body: "No prompt engineering needed for pre-built hiring workflows.",
      },
      {
        title: "Hindi, English and regional languages",
        body: "Hindi, English and regional language voice calls, with recruiters in charge.",
      },
    ],
  },
  whereCompetitorFits: {
    eyebrow: "Where Bolna fits",
    h2: "Where Bolna fits",
    paragraphs: [
      "Bolna fits teams that want a voice toolkit to build calling agents, including recruitment screens, and that can own more of the surrounding workflow.",
      "Public case material cites agency and RPO recruitment use, including an Awign example on Bolna's site.",
    ],
  },
  productExperience: {
    h2: "What recruiters review after a Huntlo call",
    label: "Illustrative hiring workflow",
    candidate: "Applicant",
    role: "Open role",
    conversationOutcome: "Structured answers captured for recruiter review",
    qualificationContext: "Scores, transcripts and next-step recommendation",
    nextAction: "Recruiter decides who advances",
  },
  buyerChecklist: {
    h2: "What to compare",
    items: [
      "Is the product a voice toolkit or a hiring system?",
      "Does sourcing sit with the voice screen?",
      "Are scoring rubrics and recruiter handoffs included?",
      "Can the same system run onboarding and retention calls?",
      "Do recruiters stay in charge of hiring decisions?",
    ],
  },
  faqs: [
    {
      question: "Is Huntlo a Bolna alternative?",
      answer:
        "Teams searching for a Bolna alternative usually compare a voice toolkit with a hiring workflow. Bolna is a voice toolkit; Huntlo is a hiring system.",
    },
    {
      question: "Does Huntlo require prompt engineering?",
      answer:
        "Huntlo is positioned as the recruiting workflow around the call — sourcing, scoring rubrics, handoffs, onboarding and retention calls, analytics — no prompt engineering needed.",
    },
    {
      question: "Can staffing agencies use Huntlo for AI recruitment calling?",
      answer:
        "Yes. Huntlo supports voice AI for staffing agencies and AI recruitment calling, with recruiters in charge of hiring decisions.",
    },
  ],
  finalCta: {
    h2: "See the hiring workflow around the call",
    body: "Review AI Voice Recruiter screens, then decide whether a voice toolkit or a hiring system fits your team.",
    cta: "Book a Demo",
  },
  methodology: {
    h2: "How this Bolna vs Huntlo comparison was prepared",
    paragraphs: [
      "Competitor statements use publicly available Bolna product pages and Huntlo product pages.",
      "Confirm current capabilities directly with each vendor.",
    ],
    lastReviewed: LAST_REVIEWED,
    sourcesNote:
      "Bolna facts from bolna.ai product pages, including the recruitment pages and public platform description. Huntlo facts from huntlo.ai product pages.",
  },
  relatedLinks: [
    { label: "Compare hub", href: "/compare" },
    { label: "AI Voice Recruiter", href: "/ai-voice-recruiter" },
    {
      label: "AI Recruitment Calling for Staffing Agencies",
      href: "/in/ai-recruitment-calling-staffing-agencies",
    },
    { label: "Recruitment Agency Automation", href: "/us/recruitment-agency-automation" },
  ],
  relatedComparisons: [
    { label: "All comparisons", href: "/compare" },
    { label: "Blue Machines vs Huntlo", href: "/compare/blue-machines" },
  ],
  aboutName: "Bolna vs Huntlo",
  competitorShortName: "Bolna",
};

export const COMPARE_BLUE_MACHINES: CompareVsCompetitorContent = {
  path: COMPARE_BLUE_MACHINES_PATH,
  seo: {
    title: COMPARE_BLUE_MACHINES_SEO.title,
    description: COMPARE_BLUE_MACHINES_SEO.description,
    primaryKeyword: "Blue Machines alternative for HR",
    supportingKeywords: [
      "enterprise voice AI for HR",
      "voice AI infrastructure for hiring",
    ],
  },
  breadcrumbs: [
    { name: "Home", href: "/" },
    { name: "Compare", href: "/compare" },
    { name: "Blue Machines vs Huntlo", href: COMPARE_BLUE_MACHINES_PATH },
  ],
  hero: {
    eyebrow: "BLUE MACHINES VS HUNTLO",
    h1: "Blue Machines vs Huntlo",
    paragraphs: [
      "Blue Machines is an enterprise voice AI platform from the Apna group. Public materials describe a horizontal platform for support, sales and ops, not an HR-specific product.",
      "Huntlo is positioned for HR-specific depth: pre-built hiring, onboarding and retention agents, a recruiter UI, ATS sync and hiring analytics.",
      "This page is a Blue Machines alternative for HR and enterprise voice AI for HR evaluations.",
    ],
    primaryCta: "Explore Huntlo",
    primaryCtaHref: "/platform/voice-ai",
    secondaryCta: "Book a Demo",
    microcopy: "Compare horizontal enterprise voice AI with HR-specific hiring workflows.",
    huntloVisual: ["Hiring agent", "Onboarding agent", "Retention agent", "Recruiter review"],
    competitorVisual:
      "Blue Machines publicly describes enterprise voice AI for customer support, sales and operational workflows.",
    panelTitle: "Horizontal platform vs HR depth",
    panelSubtitle: "Hiring, onboarding and retention",
  },
  directAnswer: {
    h2: "What is the difference between Blue Machines and Huntlo?",
    intro: "Blue Machines is a horizontal enterprise voice platform; Huntlo is HR-specific voice AI infrastructure for hiring.",
    differences: [
      {
        title: "Huntlo",
        body: "HR-specific depth vs horizontal platform: pre-built hiring/onboarding/retention agents, recruiter UI, ATS sync, hiring analytics.",
      },
      {
        title: "Blue Machines",
        body: "Enterprise voice AI platform from the Apna group; horizontal across airlines, banks and retail — support, sales and ops, not HR-specific.",
      },
    ],
    paragraphs: [
      "Public coverage describes Blue Machines as Apna's enterprise voice AI platform, with multilingual Indian-language support and enterprise deployment.",
      "Match trust questions — security, uptime and languages — in a live review rather than assuming parity.",
    ],
  },
  problem: {
    h2: "HR teams need hiring workflows, not only a horizontal voice layer.",
    paragraphs: [
      "Enterprise voice platforms can handle support and sales calls.",
      "Hiring teams also need recruiter review, ATS handoff and analytics for screening, onboarding and retention.",
    ],
    cards: [
      { title: "Hiring agents", body: "Pre-built hiring agents for screening and scheduling conversations." },
      { title: "Onboarding and retention", body: "The same HR record can continue after the hire." },
      { title: "Recruiter control", body: "Recruiters stay in charge of hiring decisions." },
    ],
  },
  productOverview: {
    h2: "How each product is positioned",
    huntlo: {
      title: "Huntlo",
      body: "Huntlo is voice AI infrastructure for hiring and HR teams, with transcripts and human review built in.",
    },
    competitor: {
      title: "Blue Machines",
      body: "Blue Machines is described publicly as Apna's enterprise voice AI platform for production deployments across industries.",
    },
  },
  comparisonMatrix: {
    h2: "Blue Machines vs Huntlo comparison",
    columns: ["Capability", "Huntlo", "Blue Machines", "What to verify"],
    rows: [
      {
        capability: "Focus",
        huntlo: "HR-specific hiring, onboarding and retention workflows",
        competitor: "Horizontal enterprise voice AI for support, sales and ops",
        whatToVerify: "Whether the product is built around recruiter workflows",
      },
      {
        capability: "Agents",
        huntlo: "Pre-built hiring, onboarding and retention agents",
        competitor: "Enterprise voice agents for customer and operational journeys",
        whatToVerify: "Which HR workflows are pre-built",
      },
      {
        capability: "Operator UI",
        huntlo: "Recruiter UI with transcripts and human review",
        competitor: "Enterprise operations for voice, chat and related channels",
        whatToVerify: "Who reviews outcomes day to day",
      },
      {
        capability: "Languages",
        huntlo: "Hindi, English and regional languages",
        competitor: "Public materials describe multilingual fluency across Indian languages",
        whatToVerify: "Language coverage for your workforce",
      },
    ],
  },
  workflowStory: {
    h2: "HR workflows on voice AI infrastructure",
    paragraphs: [
      "Huntlo runs hiring, onboarding and retention conversations with recruiter review.",
    ],
    steps: ["Hire", "Onboard", "Check in", "Retain"],
  },
  whereHuntloFits: {
    h2: "Where Huntlo fits",
    cards: [
      { title: "Pre-built HR agents", body: "Hiring, onboarding and retention agents for workforce conversations." },
      { title: "Recruiter UI", body: "Recruiters review transcripts, scores and next steps." },
      { title: "ATS sync and analytics", body: "Hiring outcomes can move into ATS workflows, with hiring analytics for review." },
    ],
  },
  whereCompetitorFits: {
    eyebrow: "Where Blue Machines fits",
    h2: "Where Blue Machines fits",
    paragraphs: [
      "Blue Machines fits enterprises evaluating a horizontal voice AI platform for support, sales and operations.",
      "Public materials from Apna and Blue Machines describe enterprise reliability, multilingual voice and deployments beyond HR.",
    ],
  },
  productExperience: {
    h2: "What HR teams review in Huntlo",
    label: "Illustrative HR workflow",
    candidate: "Candidate or employee",
    role: "Hiring or HR workflow",
    conversationOutcome: "Transcript and structured outcome",
    qualificationContext: "Recruiter or HR review",
    nextAction: "Human owner confirms the next step",
  },
  buyerChecklist: {
    h2: "What to compare",
    items: [
      "Is the platform horizontal or HR-specific?",
      "Are hiring, onboarding and retention agents pre-built?",
      "Is there a recruiter UI for review?",
      "How do outcomes sync to the ATS?",
      "Which security, uptime and language claims can each vendor document?",
    ],
  },
  faqs: [
    {
      question: "Is Huntlo a Blue Machines alternative for HR?",
      answer:
        "Huntlo is positioned as a Blue Machines alternative for HR when the buyer needs HR-specific depth: pre-built hiring, onboarding and retention agents, recruiter UI, ATS sync and hiring analytics.",
    },
    {
      question: "Is Blue Machines HR-specific?",
      answer:
        "Public positioning describes Blue Machines as an enterprise voice AI platform from the Apna group, used horizontally for support, sales and ops rather than as an HR-specific product.",
    },
    {
      question: "Where should teams review voice AI infrastructure for hiring?",
      answer:
        "Review Huntlo Voice AI infrastructure for languages, telephony, consent, call recording and API access, then confirm security and uptime claims in a live evaluation.",
    },
  ],
  finalCta: {
    h2: "Compare enterprise voice AI for HR",
    body: "Review Huntlo Voice AI infrastructure and enterprise hiring workflows with your team.",
    cta: "Book a Demo",
  },
  methodology: {
    h2: "How this Blue Machines vs Huntlo comparison was prepared",
    paragraphs: [
      "Competitor statements use public Blue Machines and Apna materials, including published coverage of the enterprise voice platform.",
      "Confirm current capabilities directly with each vendor.",
    ],
    lastReviewed: LAST_REVIEWED,
    sourcesNote:
      "Blue Machines facts from public Apna/Blue Machines materials, Fortune India coverage, and Microsoft Marketplace listing details. Huntlo facts from huntlo.ai product pages.",
  },
  relatedLinks: [
    { label: "Compare hub", href: "/compare" },
    { label: "Voice AI Infrastructure", href: "/platform/voice-ai" },
    { label: "Enterprise Hiring", href: "/solutions/enterprise-hiring" },
  ],
  relatedComparisons: [
    { label: "All comparisons", href: "/compare" },
    { label: "Bolna vs Huntlo", href: "/compare/bolna" },
  ],
  aboutName: "Blue Machines vs Huntlo",
  competitorShortName: "Blue Machines",
};

export const COMPARE_JIVIKA: CompareVsCompetitorContent = {
  path: COMPARE_JIVIKA_PATH,
  seo: {
    title: COMPARE_JIVIKA_SEO.title,
    description: COMPARE_JIVIKA_SEO.description,
    primaryKeyword: "Jivika alternative",
    supportingKeywords: ["frontline hiring AI India"],
  },
  breadcrumbs: [
    { name: "Home", href: "/" },
    { name: "Compare", href: "/compare" },
    { name: "Jivika vs Huntlo", href: COMPARE_JIVIKA_PATH },
  ],
  hero: {
    eyebrow: "JIVIKA VS HUNTLO",
    h1: "Jivika vs Huntlo",
    paragraphs: [
      "Jivika is an early-stage AI-native hiring platform for India's frontline workforce.",
      "Huntlo runs live voice workflows across screening, scheduling, joining and check-ins, plus agencies, GCC and US hiring.",
      "This page is a Jivika alternative brief for frontline hiring AI in India.",
    ],
    primaryCta: "Explore Huntlo",
    primaryCtaHref: "/in/ai-voice-retail-frontline-hiring",
    secondaryCta: "Book a Demo",
    microcopy: "Compare frontline hiring focus with live voice workflows across the hiring cycle.",
    huntloVisual: ["Screen", "Schedule", "Confirm joining", "Check in"],
    competitorVisual:
      "Jivika publicly describes an AI-native hiring platform for India's frontline and blue-collar workforce.",
    panelTitle: "Frontline hiring comparison",
    panelSubtitle: "Screening through check-ins",
  },
  directAnswer: {
    h2: "What is the difference between Jivika and Huntlo?",
    intro: "Jivika focuses on India's frontline hiring; Huntlo runs live voice workflows across a broader hiring cycle.",
    differences: [
      {
        title: "Huntlo",
        body: "Breadth and proof: live voice workflows across screening, scheduling, joining and check-ins, plus agencies/GCC/US.",
      },
      {
        title: "Jivika",
        body: "Early-stage AI-native hiring platform for India's frontline workforce, with a frontline focus.",
      },
    ],
    paragraphs: [
      "Jivika's public site describes AI matching of verified blue-collar workers with employers, currently based in Chennai.",
      "A public company profile describes AI recruiters for sourcing, screening, engagement and follow-ups, with AI voice agents described as in development at the time of that profile.",
    ],
  },
  problem: {
    h2: "Frontline hiring needs more than a first match.",
    paragraphs: [
      "Retail and warehouse hiring still needs screening, scheduling, joining confirmation and later check-ins.",
    ],
    cards: [
      { title: "Screening", body: "Voice screens capture availability and role fit for recruiter review." },
      { title: "Joining", body: "Joining confirmation calls capture intent and hesitation for HR." },
      { title: "Check-ins", body: "Employee check-ins continue after the hire." },
    ],
  },
  productOverview: {
    h2: "How each product is positioned",
    huntlo: {
      title: "Huntlo",
      body: "Huntlo runs AI voice agents for hiring, onboarding and retention in Hindi, English and regional languages, with recruiters in charge.",
    },
    competitor: {
      title: "Jivika",
      body: "Jivika publicly positions itself as an AI-native hiring platform for India's frontline and blue-collar workforce.",
    },
  },
  comparisonMatrix: {
    h2: "Jivika vs Huntlo comparison",
    columns: ["Capability", "Huntlo", "Jivika", "What to verify"],
    rows: [
      {
        capability: "Focus",
        huntlo: "Voice workflows across screening, scheduling, joining and check-ins",
        competitor: "Frontline hiring platform for India's workforce",
        whatToVerify: "Which stages are live today",
      },
      {
        capability: "Reach",
        huntlo: "Agencies, GCC and US hiring workflows as well as India frontline pages",
        competitor: "Public materials describe India frontline hiring, currently based in Chennai",
        whatToVerify: "Geography and hiring model",
      },
      {
        capability: "Voice",
        huntlo: "Live voice workflows in Hindi, English and regional languages",
        competitor: "Public profile described AI voice agents as in development",
        whatToVerify: "Current voice availability",
      },
    ],
  },
  workflowStory: {
    h2: "Live voice workflows across the hiring cycle",
    paragraphs: ["Huntlo covers screening, scheduling, joining confirmation and employee check-ins."],
    steps: ["Screen", "Schedule", "Join", "Check in"],
  },
  whereHuntloFits: {
    h2: "Where Huntlo fits",
    cards: [
      { title: "Frontline India hiring", body: "Retail and warehouse voice workflows for high-volume roles." },
      { title: "Agencies, GCC and US", body: "The same voice infrastructure supports agency, GCC and US hiring pages." },
      { title: "After the hire", body: "Joining confirmation and check-ins continue after screening." },
    ],
  },
  whereCompetitorFits: {
    eyebrow: "Where Jivika fits",
    h2: "Where Jivika fits",
    paragraphs: [
      "Jivika fits buyers evaluating an early-stage frontline hiring platform for India.",
      "Public materials emphasise matching verified blue-collar workers with employers.",
    ],
  },
  productExperience: {
    h2: "What recruiters review in Huntlo",
    label: "Illustrative frontline workflow",
    candidate: "Frontline applicant",
    role: "Retail or warehouse role",
    conversationOutcome: "Availability and fit captured",
    qualificationContext: "Transcript for recruiter review",
    nextAction: "Recruiter confirms the next step",
  },
  buyerChecklist: {
    h2: "What to compare",
    items: [
      "Are screening, scheduling, joining and check-in voice workflows live?",
      "Does the product cover agencies, GCC or US hiring if you need that reach?",
      "Which languages are supported for frontline roles?",
      "Who reviews AI outcomes before a hiring decision?",
    ],
  },
  faqs: [
    {
      question: "Is Huntlo a Jivika alternative?",
      answer:
        "Huntlo is a Jivika alternative for teams that need live voice workflows across screening, scheduling, joining and check-ins, plus agencies, GCC and US hiring.",
    },
    {
      question: "What is Jivika?",
      answer:
        "Jivika is an early-stage AI-native hiring platform for India's frontline workforce, with public materials focused on matching workers and employers.",
    },
    {
      question: "Does Huntlo support frontline hiring AI in India?",
      answer:
        "Yes. Huntlo has India frontline voice pages for retail and logistics or warehouse hiring, with recruiters in charge.",
    },
  ],
  finalCta: {
    h2: "Review frontline hiring workflows",
    body: "See Huntlo voice workflows for retail frontline and warehouse hiring.",
    cta: "Book a Demo",
  },
  methodology: {
    h2: "How this Jivika vs Huntlo comparison was prepared",
    paragraphs: [
      "Competitor statements use Jivika's public site and a public company profile.",
      "Confirm current capabilities directly with each vendor.",
    ],
    lastReviewed: LAST_REVIEWED,
    sourcesNote:
      "Jivika facts from jivika.ai and f4.fund/startups/jivika. Huntlo facts from huntlo.ai product pages.",
  },
  relatedLinks: [
    { label: "Compare hub", href: "/compare" },
    { label: "AI Voice Retail Frontline Hiring", href: "/in/ai-voice-retail-frontline-hiring" },
    { label: "AI Voice Logistics Warehouse Hiring", href: "/in/ai-voice-logistics-warehouse-hiring" },
  ],
  relatedComparisons: [
    { label: "All comparisons", href: "/compare" },
    { label: "Vahan vs Huntlo", href: "/compare/vahan" },
  ],
  aboutName: "Jivika vs Huntlo",
  competitorShortName: "Jivika",
};

export const COMPARE_VAHAN: CompareVsCompetitorContent = {
  path: COMPARE_VAHAN_PATH,
  seo: {
    title: COMPARE_VAHAN_SEO.title,
    description: COMPARE_VAHAN_SEO.description,
    primaryKeyword: "Vahan alternative",
    supportingKeywords: ["AI recruiter for blue collar hiring"],
  },
  breadcrumbs: [
    { name: "Home", href: "/" },
    { name: "Compare", href: "/compare" },
    { name: "Vahan vs Huntlo", href: COMPARE_VAHAN_PATH },
  ],
  hero: {
    eyebrow: "VAHAN VS HUNTLO",
    h1: "Vahan vs Huntlo",
    paragraphs: [
      "Vahan is a voice-first AI recruiter for blue-collar hiring in India, featured by NITI Aayog Frontier Tech.",
      "Vahan supplies candidates; Huntlo is infrastructure employers and agencies run on their own pipelines.",
      "This page is a Vahan alternative brief for teams hiring blue-collar roles on their own pipeline.",
    ],
    primaryCta: "Explore Huntlo",
    primaryCtaHref: "/in/ai-voice-delivery-partner-hiring",
    secondaryCta: "Book a Demo",
    microcopy: "Compare a candidate supply model with hiring infrastructure you operate.",
    huntloVisual: ["Your pipeline", "Voice screen", "Recruiter review", "Next hiring step"],
    competitorVisual:
      "Vahan publicly describes a voice-first AI recruiter that calls, screens, verifies and onboards blue-collar workers.",
    panelTitle: "Candidate supply vs hiring infrastructure",
    panelSubtitle: "Who runs the pipeline",
  },
  directAnswer: {
    h2: "What is the difference between Vahan and Huntlo?",
    intro: "Vahan supplies candidates; Huntlo is infrastructure employers and agencies run on their own pipelines.",
    differences: [
      {
        title: "Huntlo",
        body: "Huntlo is infrastructure employers and agencies run on their own pipelines, with recruiters in charge.",
      },
      {
        title: "Vahan",
        body: "Vahan is a voice-first AI recruiter for blue-collar hiring in India, with an employer marketplace model.",
      },
    ],
    paragraphs: [
      "NITI Aayog Frontier Tech describes Vahan as a voice-first AI recruiter that guides candidates from job discovery through onboarding.",
      "Vahan's public site describes hiring blue-collar talent at scale, with voice AI that calls, screens, verifies and onboards workers.",
    ],
  },
  problem: {
    h2: "Some teams need candidates supplied. Others need to run their own pipeline.",
    paragraphs: [
      "Employers and agencies that already have applicants need screening, scheduling and follow-up on those records.",
    ],
    cards: [
      { title: "Own pipeline", body: "Screen applicants already in your ATS or agency desk." },
      { title: "Recruiter control", body: "Recruiters review transcripts and scores before decisions." },
      { title: "Blue-collar roles", body: "Delivery partner hiring still needs structured voice screens." },
    ],
  },
  productOverview: {
    h2: "How each product is positioned",
    huntlo: {
      title: "Huntlo",
      body: "Huntlo is voice AI infrastructure for hiring: employers and agencies run AI voice agents on their own candidate pipelines.",
    },
    competitor: {
      title: "Vahan",
      body: "Vahan publicly positions a voice-first AI recruiter and blue-collar worker network for high-volume hiring in India.",
    },
  },
  comparisonMatrix: {
    h2: "Vahan vs Huntlo comparison",
    columns: ["Capability", "Huntlo", "Vahan", "What to verify"],
    rows: [
      {
        capability: "Model",
        huntlo: "Infrastructure employers and agencies run on their own pipelines",
        competitor: "Supplies candidates through a blue-collar hiring network",
        whatToVerify: "Whether you need candidate supply or pipeline software",
      },
      {
        capability: "Hiring use",
        huntlo: "AI recruiter workflows for blue-collar and high-volume hiring",
        competitor: "Voice-first AI recruiter for blue-collar hiring in India",
        whatToVerify: "Who owns the candidate relationship",
      },
      {
        capability: "Control",
        huntlo: "Recruiters stay in charge of hiring decisions",
        competitor: "Public materials describe AI handling most of the recruitment workflow, with human oversight",
        whatToVerify: "Where human review sits in each model",
      },
    ],
  },
  workflowStory: {
    h2: "Run voice hiring on your own pipeline",
    paragraphs: ["Huntlo calls, screens and follows up with candidates already in the employer's or agency's pipeline."],
    steps: ["Load pipeline", "Voice screen", "Review", "Advance"],
  },
  whereHuntloFits: {
    h2: "Where Huntlo fits",
    cards: [
      { title: "Own pipeline", body: "Employers and agencies run Huntlo on candidates they already have." },
      { title: "Blue-collar hiring", body: "Delivery partner hiring can use AI voice screens with recruiter review." },
      { title: "Hiring infrastructure", body: "The same system supports screening, scheduling and follow-up." },
    ],
  },
  whereCompetitorFits: {
    eyebrow: "Where Vahan fits",
    h2: "Where Vahan fits",
    paragraphs: [
      "Vahan fits employers looking for blue-collar candidate supply and placement volume.",
      "Public materials describe an employer marketplace and a worker network.",
    ],
  },
  productExperience: {
    h2: "What recruiters review in Huntlo",
    label: "Illustrative pipeline workflow",
    candidate: "Delivery partner applicant",
    role: "Delivery partner",
    conversationOutcome: "Availability and role fit captured",
    qualificationContext: "Transcript and score for recruiter review",
    nextAction: "Recruiter decides the next hiring step",
  },
  buyerChecklist: {
    h2: "What to compare",
    items: [
      "Do you need candidate supply or software for your own pipeline?",
      "Who owns the candidate record after the call?",
      "Can recruiters review transcripts and scores?",
      "Does the workflow cover blue-collar roles you hire for?",
    ],
  },
  faqs: [
    {
      question: "Is Huntlo a Vahan alternative?",
      answer:
        "Huntlo is a Vahan alternative when the buyer wants hiring infrastructure rather than candidate supply. Vahan supplies candidates; Huntlo is infrastructure employers and agencies run on their own pipelines.",
    },
    {
      question: "What is Vahan?",
      answer:
        "Vahan is a voice-first AI recruiter for blue-collar hiring in India, featured by NITI Aayog Frontier Tech.",
    },
    {
      question: "Can Huntlo support an AI recruiter for blue collar hiring?",
      answer:
        "Yes. Huntlo supports AI voice workflows for blue-collar hiring, including delivery partner hiring, on the employer's or agency's own pipeline.",
    },
  ],
  finalCta: {
    h2: "Run blue-collar hiring on your own pipeline",
    body: "Review Huntlo voice workflows for delivery partner hiring.",
    cta: "Book a Demo",
  },
  methodology: {
    h2: "How this Vahan vs Huntlo comparison was prepared",
    paragraphs: [
      "Competitor statements use Vahan's public site and NITI Aayog Frontier Tech coverage.",
      "Confirm current capabilities directly with each vendor.",
    ],
    lastReviewed: LAST_REVIEWED,
    sourcesNote:
      "Vahan facts from vahan.ai and NITI Aayog Frontier Tech. Huntlo facts from huntlo.ai product pages.",
  },
  relatedLinks: [
    { label: "Compare hub", href: "/compare" },
    { label: "AI Voice Delivery Partner Hiring", href: "/in/ai-voice-delivery-partner-hiring" },
  ],
  relatedComparisons: [
    { label: "All comparisons", href: "/compare" },
    { label: "Jivika vs Huntlo", href: "/compare/jivika" },
  ],
  aboutName: "Vahan vs Huntlo",
  competitorShortName: "Vahan",
};
