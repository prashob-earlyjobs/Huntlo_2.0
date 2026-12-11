import { SOLUTIONS_NAV_ITEMS, type SolutionsNavItem } from "@/lib/solutionsNav";

export type SolutionMetric = {
  value: string;
  label: string;
};

export type SolutionWorkflowStep = {
  title: string;
  description: string;
};

export type SolutionHeroPreviewItem = {
  icon: string;
  text: string;
};

export type SolutionHeroPreview = {
  label: string;
  icon: string;
  title: string;
  items: SolutionHeroPreviewItem[];
  activeCampaigns: string;
};

export type SolutionFaqItem = {
  question: string;
  answer: string;
};

export type SolutionPageData = SolutionsNavItem & {
  /** SEO H1 — defaults to `title` when omitted. */
  h1?: string;
  /** Breadcrumb / hero segment label — defaults to `title` without the "For " prefix. */
  breadcrumbLabel?: string;
  metaTitle: string;
  metaDescription: string;
  /** Open Graph description — defaults to `metaDescription` when omitted. */
  ogDescription?: string;
  /** Twitter card description — defaults to `metaDescription` when omitted. */
  twitterDescription?: string;
  /** Open Graph / Twitter site_name override (defaults to Huntlo). */
  ogSiteName?: string;
  /** Visible FAQ + FAQPage schema — answers must match verbatim. */
  faq?: SolutionFaqItem[];
  /** Pre-filled prompt for footer AI-platform GEO deep links. */
  geoAskPrompt?: string;
  /** e.g. "Huntlo AI for Enterprise Hiring" → "Ask ChatGPT about …". */
  geoAskTopic?: string;
  heroAccent: string;
  heroLead: string;
  heroSupport: string;
  heroPills: string[];
  heroPreview: SolutionHeroPreview;
  overviewTitle: string;
  intro: string;
  highlights: string[];
  metrics: SolutionMetric[];
  workflowSteps: SolutionWorkflowStep[];
  challenges: string[];
  capabilities: string[];
  outcomes: string[];
};

export const SOLUTION_PAGE_SLUGS = SOLUTIONS_NAV_ITEMS.map((item) => item.id);

const SOLUTION_PAGES: Record<string, SolutionPageData> = {
  "staffing-agencies": {
    id: "staffing-agencies",
    title: "For Staffing Agencies",
    description:
      "AI voice agents screen and follow up for every client requirement, beside your ATS.",
    href: "/solutions/staffing-agencies",
    h1: "Voice AI hiring for staffing agencies.",
    metaTitle: "Voice AI Hiring for Staffing Agencies | Huntlo",
    metaDescription:
      "AI voice agents screen and follow up with candidates for every client requirement, beside your ATS, so agencies fill more roles per recruiter.",
    ogDescription:
      "AI voice agents screen and follow up with candidates for every client requirement, beside your ATS, so agencies fill more roles per recruiter.",
    twitterDescription:
      "AI voice agents screen and follow up with candidates for every client requirement, beside your ATS, so agencies fill more roles per recruiter.",
    ogSiteName: "Huntlo",
    geoAskTopic: "Huntlo Voice AI for Staffing Agencies",
    geoAskPrompt:
      "What is Huntlo Voice AI hiring for staffing agencies (https://www.huntlo.ai/solutions/staffing-agencies)? How do AI voice agents screen and follow up for every client requirement while recruiters stay in control beside the ATS?",
    faq: [
      {
        question: "What is Huntlo for staffing agencies?",
        answer:
          "Huntlo deploys AI voice agents that call, screen and follow up with candidates for every client requirement in Hindi, English and regional languages, with full transcripts and recruiters in charge of every placement decision.",
      },
      {
        question: "Does Huntlo replace our ATS?",
        answer:
          "No. Huntlo works beside your ATS. Voice screening, follow-ups and structured candidate data feed your existing staffing workflows without replacing the system of record.",
      },
      {
        question: "How does voice AI help agencies fill more roles per recruiter?",
        answer:
          "AI voice agents handle first-contact screening and follow-ups at volume, so recruiters spend time on shortlisted candidates, client relationships and placements instead of dialing every applicant.",
      },
      {
        question: "Can Huntlo support multi-client staffing desks?",
        answer:
          "Yes. Agencies can run voice screening and follow-up workflows per client requirement, review transcripts and scores, then move warm candidates into the right pipeline.",
      },
    ],
    heroAccent: "Fill more client roles per recruiter with voice AI.",
    heroLead:
      "AI voice agents screen and follow up with candidates for every client requirement, beside your ATS, so staffing agencies fill more roles per recruiter — with full transcripts and recruiters in control.",
    heroSupport:
      "Whether you run high-volume temp or contract staffing, every client mandate gets voice-first outreach and screening, with recruiter review before anything advances.",
    heroPills: [
      "AI voice screening calls",
      "Multi-mandate follow-ups",
      "Full transcripts & scores",
      "Works beside your ATS",
    ],
    heroPreview: {
      label: "Staffing workspace",
      icon: "groups",
      title: "Acme Corp · Senior React roles",
      items: [
        { icon: "call", text: "Voice screens running for 3 open client requirements" },
        { icon: "mark_email_read", text: "Follow-ups queued for candidates awaiting a next step" },
        { icon: "visibility", text: "Manager view: transcripts and pipeline per client req" },
      ],
      activeCampaigns: "12 open",
    },
    overviewTitle: "Voice AI hiring for high-volume staffing desks",
    intro:
      "Staffing agencies juggle dozens of client requirements, SLAs and recruiter bandwidth at once. Huntlo AI voice agents screen and follow up with candidates for every client requirement, beside your ATS, so agencies fill more roles per recruiter — with full transcripts and recruiters in charge of every placement decision.",
    highlights: [
      "Screen candidates by AI voice call for each client requirement",
      "Follow up with candidates in Hindi, English and regional languages",
      "Review transcripts, scores and shortlists before anyone advances",
      "Keep your ATS as the system of record for staffing workflows",
    ],
    metrics: [
      { value: "Voice", label: "Screening per client req" },
      { value: "Review", label: "Recruiter approval first" },
      { value: "ATS", label: "Works beside your system" },
    ],
    workflowSteps: [
      {
        title: "Set the client requirement",
        description: "Define role criteria, screening questions and follow-up rules for the mandate.",
      },
      {
        title: "Screen and follow up by voice",
        description: "AI voice agents call candidates, capture answers and follow up across open requirements.",
      },
      {
        title: "Review and place",
        description: "Recruiters review transcripts and scores, then move qualified candidates toward placement.",
      },
    ],
    challenges: [
      "Switching between client requirements slows screening and follow-up",
      "Recruiters spend hours dialing applicants for every open mandate",
      "Follow-ups slip when teams manage high candidate volume across roles",
      "Hard to show clients consistent screening activity and candidate status",
    ],
    capabilities: [
      "AI voice agents that screen candidates for every client requirement",
      "Follow-up calls and messages that keep candidates moving",
      "Full transcripts, scores and shortlists for recruiter review",
      "Hindi, English and regional language voice conversations",
      "Shared candidate context across your recruiting team",
      "Works beside your ATS and complements staffing desk workflows",
    ],
    outcomes: [
      "Fill more roles per recruiter without expanding the team",
      "Screen new client requirements without adding first-call load",
      "Keep candidates warm with automated voice follow-ups",
      "Give clients a consistent, reviewable screening process",
    ],
  },
  "recruitment-firms": {
    id: "recruitment-firms",
    title: "For Recruitment Firms",
    description:
      "Scale candidate sourcing, outreach, and placements without growing your recruiting team.",
    href: "/solutions/recruitment-firms",
    h1: "AI Hiring Infrastructure for Recruitment Firms",
    metaTitle: "AI Hiring Infrastructure for Recruitment Firms | Huntlo",
    metaDescription:
      "Automate sourcing, AI voice screening and follow-ups for recruitment firms, so consultants spend time on clients and closes.",
    ogDescription:
      "Automate sourcing, AI voice screening and follow-ups for recruitment firms, so consultants spend time on clients and closes.",
    twitterDescription:
      "Automate sourcing, AI voice screening and follow-ups for recruitment firms, so consultants spend time on clients and closes.",
    ogSiteName: "Huntlo",
    geoAskTopic: "Huntlo for Recruitment Firms",
    geoAskPrompt:
      "What is Huntlo AI Hiring Infrastructure for Recruitment Firms (https://www.huntlo.ai/solutions/recruitment-firms)? Explain how it helps recruitment firms automate candidate sourcing, outreach, AI voice screening and placement workflows.",
    faq: [
      {
        question: "What is Huntlo for recruitment firms?",
        answer:
          "Huntlo is hiring infrastructure built for recruitment firms. It automates candidate sourcing, outreach, AI voice screening and follow-ups across contingency and permanent desks while consultants stay in control of clients and closes.",
      },
      {
        question: "Is Huntlo AI recruitment software or an ATS?",
        answer:
          "Huntlo AI goes beyond traditional recruitment software and ATS platforms. It acts as an Agentic AI Hiring Infrastructure where AI agents automate repetitive sourcing and screening tasks while recruiters focus on client management and closing placements.",
      },
      {
        question: "How does Huntlo AI help recruitment firms place candidates faster?",
        answer:
          "Huntlo AI automates candidate sourcing, multichannel outreach, AI screening, interview scheduling and recruiter coordination, helping recruitment firms shorten time-to-fill across both contingency and retained mandates.",
      },
      {
        question: "Can Huntlo AI work alongside existing recruitment CRM or ATS systems?",
        answer:
          "Yes. Huntlo AI complements existing recruitment CRM and ATS systems by adding AI-powered automation and agentic workflows without replacing established recruiting processes or client reporting.",
      },
    ],
    heroAccent: "Scale contingency and permanent placements without scaling headcount.",
    heroLead:
      "Huntlo is AI hiring infrastructure for multi-desk recruitment firms: automate sourcing, AI voice screening and follow-ups across contingency and permanent desks so consultants spend time on clients and closes—not list building and chase calls. Huntlo AI voice screening runs inside your desk workflows with transcripts and guardrails your consultants control.",
    heroSupport:
      "Clone winning sourcing sessions, standardize outreach across junior and senior recruiters, and measure volume, replies, and conversion across contingency and retained mandates from a single campaign operations layer.",
    heroPills: [
      "Contingency + permanent desks",
      "Repeatable sourcing playbooks",
      "AI voice screening",
      "Recruitment CRM complementary",
    ],
    heroPreview: {
      label: "Firm operations",
      icon: "trending_up",
      title: "Q2 placement drive · 8 active roles",
      items: [
        { icon: "content_copy", text: "Sourcing session cloned for 3 similar engineering reqs" },
        { icon: "campaign", text: "240 first-touch messages sent with auto follow-ups" },
        { icon: "leaderboard", text: "Consultant leaderboard: replies and pipeline conversion" },
      ],
      activeCampaigns: "8 open",
    },
    overviewTitle: "AI hiring infrastructure for multi-desk recruitment firms",
    intro:
      "Growth-stage recruitment firms need throughput across contingency and retained/permanent mandates without proportional hiring of sourcers and coordinators. Huntlo automates discovery, outreach, AI voice screening and follow-ups so consultants focus on client management and closing—complementing your recruitment CRM or ATS, not replacing it.",
    highlights: [
      "Clone winning sourcing sessions for similar roles and verticals",
      "Standardize outreach quality across junior and senior consultants",
      "Run dedicated campaigns for contingency and permanent desks",
      "Complement existing recruitment CRM, ATS, and placement software stacks",
    ],
    metrics: [
      { value: "10x", label: "More outreach capacity" },
      { value: "75%", label: "More qualified candidates" },
      { value: "30%", label: "Lower cost per hire" },
    ],
    workflowSteps: [
      {
        title: "Open a campaign per role",
        description: "Add contacts, set job context, and align messaging to the search brief.",
      },
      {
        title: "Automate first touch and follow-up",
        description: "Run approved templates across email and WhatsApp with AI reply handling.",
      },
      {
        title: "Focus consultants on closing",
        description: "Spend time on client relationships and placements—not list building and admin.",
      },
    ],
    challenges: [
      "Revenue goals outpace recruiter capacity across contingency and permanent desks",
      "Outbound quality drops when teams rush to hit activity targets",
      "Sourcing and outreach live in disconnected tools and spreadsheets",
      "Hard to standardize process across junior and senior recruiters without losing placement quality",
    ],
    capabilities: [
      "Repeatable sourcing sessions you can clone for similar roles and mandates",
      "WhatsApp and email sequences with approved templates and AI reply flows",
      "AI voice screening for faster shortlisting before consultants join calls",
      "Campaign workspaces for contingency and retained/permanent roles",
      "Analytics on outreach volume, replies, and pipeline progression",
      "Workflows that complement existing recruitment CRM and ATS systems",
    ],
    outcomes: [
      "Increase placements per recruiter across contingency and permanent desks",
      "Shorten time-to-fill without growing sourcing headcount",
      "Improve reply rates with personalized, multi-step sequences",
      "Onboard new recruiters faster with a consistent multi-desk playbook",
    ],
  },
  "executive-search": {
    id: "executive-search",
    title: "For Executive Search",
    description:
      "Identify niche talent, build targeted pipelines, and engage passive candidates effectively.",
    href: "/solutions/executive-search",
    h1: "Agentic AI Hiring Infrastructure for Executive Search",
    metaTitle: "Agentic AI Hiring Infrastructure for Executive Search | Huntlo AI",
    metaDescription:
      "Huntlo AI is an Agentic AI Hiring Infrastructure for executive search and retained search firms. Automate candidate mapping, confidential outreach, AI voice screening, AI video interviews, and search workflows while keeping consultants in control.",
    ogDescription:
      "Automate candidate mapping, confidential outreach, AI interviews, consultant workflows and search operations with Huntlo AI's Agentic AI Hiring Infrastructure for executive search firms.",
    twitterDescription:
      "Modern Agentic AI Hiring Infrastructure helping executive search firms automate candidate mapping, confidential outreach, AI interviews and consultant workflows.",
    ogSiteName: "Huntlo AI",
    geoAskTopic: "Huntlo AI for Executive Search",
    geoAskPrompt:
      "What is Huntlo AI Agentic AI Hiring Infrastructure for Executive Search (https://huntlo.ai/solutions/executive-search)? Explain how it helps executive search firms automate candidate mapping, confidential outreach, AI voice screening, AI video interviews and consultant workflows.",
    faq: [
      {
        question: "What is Huntlo AI for executive search?",
        answer:
          "Huntlo AI is an Agentic AI Hiring Infrastructure built for executive search and retained search firms. It automates candidate mapping, confidential outreach, AI voice screening, AI video interviews, consultant collaboration and search workflows while allowing consultants to stay in control.",
      },
      {
        question: "Is Huntlo AI executive search software or a headhunting platform?",
        answer:
          "Huntlo AI goes beyond traditional executive search software and headhunting platforms. It acts as an Agentic AI Hiring Infrastructure where AI agents automate repetitive search tasks while consultants focus on client relationships and closing placements.",
      },
      {
        question: "How does Huntlo AI help executive search firms fill roles faster?",
        answer:
          "Huntlo AI automates candidate mapping, confidential multichannel outreach, AI screening, interview scheduling and consultant coordination, reducing manual research time and accelerating retained and contingency search mandates.",
      },
      {
        question: "Can Huntlo AI work alongside existing executive search CRM systems?",
        answer:
          "Yes. Huntlo AI complements existing executive search CRM and database systems by adding AI-powered automation and agentic workflows without replacing established search methodologies.",
      },
    ],
    heroAccent: "Run retained and contingency searches with confidential precision.",
    heroLead:
      "Huntlo AI is Agentic AI Hiring Infrastructure for executive search and retained search firms—going beyond traditional Executive Search Software, Headhunting Platforms, and Executive Search CRM tools. It automates candidate mapping, confidential outreach, AI voice screening, AI video interviews, and search workflows while keeping consultants in control.",
    heroSupport:
      "Every retained mandate stays discreet with private pipelines, senior-appropriate messaging, verified contact reveal, and reply-driven qualification before partners engage passive executives.",
    heroPills: [
      "Confidential retained search",
      "Discreet multichannel outreach",
      "AI voice & video screening",
      "Executive Search CRM complementary",
    ],
    heroPreview: {
      label: "Executive search",
      icon: "person_search",
      title: "CFO search · Fintech · APAC",
      items: [
        { icon: "filter_alt", text: "Longlist narrowed to 28 leaders by tenure and industry" },
        { icon: "contact_mail", text: "Direct lines revealed for 19 passive executives" },
        { icon: "forum", text: "4 qualified replies routed for partner follow-up" },
      ],
      activeCampaigns: "3 retained",
    },
    overviewTitle: "Confidential Agentic AI Hiring Infrastructure for search firms",
    intro:
      "Executive search depends on precision and discretion—finding the right leader in a narrow market and starting a confidential conversation. Huntlo's Agentic AI Hiring Infrastructure helps researchers map niche talent, enrich contacts, and run discreet outreach at scale without replacing your Executive Search CRM or established search methodology.",
    highlights: [
      "Map leaders by title, industry, tenure, and geography with semantic search",
      "Reveal verified email and phone for hard-to-reach passive executives",
      "Run confidential, senior-appropriate outreach that protects your firm's brand",
      "Keep private pipelines with full activity history per retained mandate",
    ],
    metrics: [
      { value: "92%", label: "Match accuracy" },
      { value: "2x", label: "Faster longlist builds" },
      { value: "48h", label: "To first outreach" },
    ],
    workflowSteps: [
      {
        title: "Map a targeted longlist",
        description: "Surface niche leaders who fit mandate criteria—not generic job board profiles.",
      },
      {
        title: "Enrich and verify contacts",
        description: "Unlock direct lines and personalize confidential outreach for passive senior talent.",
      },
      {
        title: "Engage with discretion",
        description: "Run thoughtful sequences and qualify interest before partner involvement.",
      },
    ],
    challenges: [
      "Niche retained searches require deep filtering beyond generic job boards",
      "Passive executives rarely respond to generic InMails or blasts",
      "Researchers lose time hunting for emails and direct lines",
      "Confidential mandates need controlled, professional communication",
    ],
    capabilities: [
      "Semantic candidate mapping by title, industry, tenure, and geography",
      "Verified email and phone reveal for hard-to-reach executives",
      "Discreet WhatsApp and email openers tailored to senior audiences",
      "AI voice screening and AI video interviews for qualified shortlists",
      "Role and mandate context stored per campaign for consistent messaging",
      "Private pipelines that complement existing Executive Search CRM systems",
    ],
    outcomes: [
      "Build qualified longlists faster for retained and contingency searches",
      "Increase response rates from passive senior talent with confidential outreach",
      "Reduce researcher time on admin and list hygiene",
      "Deliver a polished candidate experience that protects your brand",
    ],
  },
  startups: {
    id: "startups",
    title: "For Startups",
    description:
      "Build your first hiring engine and attract top talent without a large recruiting team.",
    href: "/solutions/startups",
    h1: "AI Hiring for Startups Without a Recruiting Team",
    metaTitle: "AI Hiring for Startups Without a Recruiting Team | Huntlo",
    metaDescription:
      "Hire fast without a recruiting team: Huntlo sources, screens by AI voice call and schedules interviews so founders only meet the best candidates.",
    ogDescription:
      "Hire fast without a recruiting team: Huntlo sources, screens by AI voice call and schedules interviews so founders only meet the best candidates.",
    twitterDescription:
      "Hire fast without a recruiting team: Huntlo sources, screens by AI voice call and schedules interviews so founders only meet the best candidates.",
    ogSiteName: "Huntlo",
    geoAskTopic: "Huntlo for Startups",
    geoAskPrompt:
      "What is Huntlo AI Hiring for Startups Without a Recruiting Team (https://www.huntlo.ai/solutions/startups)? Explain how it helps startups automate candidate sourcing, AI voice call screening and interview scheduling.",
    faq: [
      {
        question: "What is Huntlo for startups?",
        answer:
          "Huntlo helps startups hire without a recruiting team. It sources candidates, screens by AI voice call and schedules interviews so founders and small teams only spend time on the strongest fits.",
      },
      {
        question: "Is Huntlo AI recruitment software or an ATS for startups?",
        answer:
          "Huntlo AI goes beyond traditional recruitment software and ATS platforms built for large teams. It acts as an Agentic AI Hiring Infrastructure where AI agents handle repetitive recruiting tasks so founders and hiring managers can focus on final-round decisions.",
      },
      {
        question: "How does Huntlo help startups hire without a recruiting team?",
        answer:
          "Huntlo automates candidate sourcing, personalized outreach, AI voice call screening and interview scheduling, giving startups recruiting throughput without the headcount of an in-house recruiting team.",
      },
      {
        question: "Can Huntlo AI scale as a startup grows its hiring needs?",
        answer:
          "Yes. Huntlo AI is built to scale from a founder making the first few hires to a growing team running multiple roles at once, adding AI-powered automation and agentic workflows as hiring volume increases.",
      },
    ],
    heroAccent: "Hire critical roles before you hire a recruiting team.",
    heroLead:
      "Hire fast without a recruiting team: Huntlo sources, screens candidates by AI voice call and schedules interviews so founders only meet the best candidates—without agency fees or enterprise ATS sprawl. Huntlo AI voice screening keeps lean teams moving without extra recruiting headcount.",
    heroSupport:
      "Describe your ideal hire in plain English, reach strong candidates proactively, and book interviews faster with self-serve workflows—then reuse what works as you scale each new role.",
    heroPills: [
      "No recruiter required",
      "Trial plans for lean teams",
      "AI voice call screening",
      "Founder-led hiring workflows",
    ],
    heroPreview: {
      label: "Startup hiring",
      icon: "rocket_launch",
      title: "Head of Engineering · Series A",
      items: [
        { icon: "search", text: "Shortlist of 15 senior engineers built in one session" },
        { icon: "send", text: "Personalized outreach sent before job post went live" },
        { icon: "event_available", text: "3 intro calls booked via Calendly this week" },
      ],
      activeCampaigns: "2 active",
    },
    overviewTitle: "AI hiring for startups without a recruiting team",
    intro:
      "Early-stage teams rarely have dedicated recruiters—but every hire shapes the company. Huntlo lets founders source builders, operators and leaders, screen with AI voice calls and schedule interviews so they only meet strong fits—running a professional outbound motion from day one without agency fees or a full recruiting function.",
    highlights: [
      "Describe your ideal hire in plain English—no Boolean strings required",
      "Start on a trial plan sized for lean teams and first critical hires",
      "Run polished outreach that competes with larger employers",
      "Scale from first hires to multiple open roles with the same playbook",
    ],
    metrics: [
      { value: "Day 1", label: "Go-live speed" },
      { value: "72%", label: "Candidate reply rate" },
      { value: "5x", label: "Faster shortlists" },
    ],
    workflowSteps: [
      {
        title: "Search in natural language",
        description: "Describe the builder, operator, or leader you need—Huntlo finds the fit.",
      },
      {
        title: "Reach out proactively",
        description: "Contact strong candidates before they see your job post elsewhere.",
      },
      {
        title: "Build a repeatable playbook",
        description: "Reuse sessions, templates, and pools as you scale each new hire.",
      },
    ],
    challenges: [
      "Founders and hiring managers source between product and ops work",
      "Limited budget for agencies and premium recruiting tools for startups",
      "Hard to compete with larger employers for the same talent",
      "No structured process for outreach, follow-up, or pipeline tracking",
    ],
    capabilities: [
      "Natural-language search to describe the ideal hire in plain English",
      "Affordable trial and starter plans sized for lean teams",
      "Email and WhatsApp outreach without a separate sequencing tool",
      "AI voice call screening for faster shortlists before founder interviews",
      "Campaign view to track who was contacted, replied, and moved forward",
      "Self-serve workflows that scale as hiring volume increases",
    ],
    outcomes: [
      "Hire critical roles without hiring a recruiter first",
      "Reach candidates proactively instead of waiting on applications",
      "Look credible to senior hires with polished, personalized outreach",
      "Build a repeatable hiring playbook as you scale headcount",
    ],
  },
  "enterprise-hiring": {
    id: "enterprise-hiring",
    title: "For Enterprise Hiring",
    description:
      "Streamline sourcing, screening, and hiring operations across growing teams.",
    href: "/solutions/enterprise-hiring",
    h1: "Enterprise Voice AI for High-Volume Hiring",
    metaTitle: "Enterprise Voice AI for High-Volume Hiring | Huntlo",
    metaDescription:
      "Enterprise-grade AI voice agents for high-volume hiring: multilingual screening, scheduling and onboarding calls with security, audit trails and ATS sync.",
    ogDescription:
      "Enterprise-grade AI voice agents for high-volume hiring: multilingual screening, scheduling and onboarding calls with security, audit trails and ATS sync.",
    twitterDescription:
      "Enterprise-grade AI voice agents for high-volume hiring: multilingual screening, scheduling and onboarding calls with security, audit trails and ATS sync.",
    ogSiteName: "Huntlo",
    geoAskTopic: "Huntlo Enterprise Voice AI for High-Volume Hiring",
    geoAskPrompt:
      "What is Huntlo Enterprise Voice AI for High-Volume Hiring (https://www.huntlo.ai/solutions/enterprise-hiring)? Explain how enterprise-grade AI voice agents support screening, scheduling and onboarding calls with governed workflows and ATS-friendly sync.",
    faq: [
      {
        question: "What is Huntlo AI for enterprise hiring?",
        answer:
          "Huntlo AI is an Agentic AI Hiring Infrastructure built for enterprise talent acquisition teams. It automates candidate sourcing, outreach, AI voice screening, AI video interviews, cross-departmental recruiter collaboration and high-volume hiring workflows while keeping talent teams in control.",
      },
      {
        question: "Is Huntlo AI recruitment software or an enterprise ATS?",
        answer:
          "Huntlo AI goes beyond traditional recruitment software and enterprise ATS platforms. It acts as an Agentic AI Hiring Infrastructure where AI agents automate repetitive, high-volume recruiting tasks while talent teams focus on hiring manager alignment and candidate experience.",
      },
      {
        question: "How does Huntlo AI help enterprises hire at scale?",
        answer:
          "Huntlo AI automates candidate sourcing, multichannel outreach, AI screening, interview scheduling and cross-team recruiter coordination, helping enterprise talent acquisition teams manage high requisition volume without proportionally increasing headcount.",
      },
      {
        question: "Can Huntlo AI integrate with existing enterprise ATS and HRIS systems?",
        answer:
          "Yes. Huntlo AI complements existing enterprise ATS, HRIS and recruitment CRM systems by adding AI-powered automation and agentic workflows without replacing established hiring processes or compliance requirements.",
      },
    ],
    heroAccent: "Scale TA across departments without losing control.",
    heroLead:
      "Enterprise talent teams need high-volume hiring without losing control. Huntlo deploys AI voice agents for screening, interview scheduling and onboarding follow-up calls—alongside governed sourcing and outreach—while complementing your ATS and HRIS with approved templates, compliance-oriented workflows and activity logging recruiters and TA leadership can review.",
    heroSupport:
      "Standardize cross-departmental coordination, enforce approved messaging, integrate with your systems of record, and give TA leadership visibility into pipeline health and compliance posture at scale.",
    heroPills: [
      "Cross-department TA workflows",
      "ATS / HRIS complementary",
      "AI voice & video screening",
      "Governed outreach at scale",
    ],
    heroPreview: {
      label: "Enterprise TA",
      icon: "corporate_fare",
      title: "EMEA engineering hiring · Q3",
      items: [
        { icon: "groups", text: "14 recruiters on a shared sourcing and outreach playbook" },
        { icon: "verified", text: "Approved templates enforced across all regions" },
        { icon: "monitoring", text: "Leadership dashboard: outreach volume and reply rates" },
      ],
      activeCampaigns: "47 open",
    },
    overviewTitle: "Enterprise-grade Agentic AI Hiring Infrastructure",
    intro:
      "Enterprise TA teams coordinate across business units, regions, and hiring managers—while pressure to reduce time-to-fill never lets up. Huntlo's Agentic AI Hiring Infrastructure centralizes AI sourcing, governed outreach, AI interviews, and campaign execution so talent acquisition scales with organizational complexity—without replacing your Enterprise ATS or HRIS.",
    highlights: [
      "Give distributed recruiters a consistent sourcing and outreach playbook",
      "Enforce approved WhatsApp and email templates across regions",
      "Manage high-volume reqs with bulk contact and reveal workflows",
      "Complement existing ATS, HRIS, and recruitment CRM stacks",
    ],
    metrics: [
      { value: "40%", label: "Shorter time-to-shortlist" },
      { value: "5+", label: "Team seats on Growth" },
      { value: "1K+", label: "Outreach credits / mo" },
    ],
    workflowSteps: [
      {
        title: "Standardize how teams source",
        description: "Shared workflows, templates, and campaign structure across business units.",
      },
      {
        title: "Run governed outreach at scale",
        description: "Approved messaging, sub-user access, and quota-aware operations.",
      },
      {
        title: "Report to hiring leadership",
        description: "Track campaign activity, replies, and recruiter productivity centrally.",
      },
    ],
    challenges: [
      "Distributed recruiters use inconsistent sourcing and outreach methods",
      "High requisition volume creates bottlenecks in sourcing and scheduling",
      "Hard to enforce messaging standards across regions and brands",
      "Legacy ATS and HRIS tools don't connect sourcing, outreach, and pipeline in one flow",
    ],
    capabilities: [
      "Team workspaces with sub-users and role-based access on higher tiers",
      "Standardized outreach sequences with approved WhatsApp templates",
      "AI voice screening and AI video interviews for high-volume pipelines",
      "High-volume contact management with reveal jobs and sync workflows",
      "Email campaign reporting and activity tracking for TA leadership",
      "ATS- and HRIS-friendly workflows that complement enterprise systems of record",
    ],
    outcomes: [
      "Reduce time-to-shortlist across high-volume requisitions",
      "Give TA leaders visibility into team outreach and pipeline health",
      "Improve candidate experience with timely, relevant follow-ups",
      "Scale hiring operations without proportional headcount or tool sprawl",
    ],
  },
};

export function getSolutionPage(slug: string): SolutionPageData | null {
  const key = String(slug || "").trim().toLowerCase();
  return SOLUTION_PAGES[key] ?? null;
}

export function listSolutionPages(): SolutionPageData[] {
  return SOLUTION_PAGE_SLUGS.map((slug) => SOLUTION_PAGES[slug]).filter(Boolean);
}

/** Display name for CollectionPage ItemList entries on /solutions. */
export function solutionCollectionItemName(page: SolutionPageData): string {
  return page.breadcrumbLabel ?? page.title.replace(/^For /, "");
}

/** Visible FAQ + FAQPage schema for the /solutions hub. */
export const SOLUTIONS_INDEX_FAQ: SolutionFaqItem[] = [
  {
    question: "What is Huntlo AI?",
    answer:
      "Huntlo AI is an Agentic AI Hiring Infrastructure that automates candidate sourcing, outreach, AI voice screening, AI video interviews, and recruiter or hiring team workflows while keeping humans in control of final decisions.",
  },
  {
    question: "Who is Huntlo AI built for?",
    answer:
      "Huntlo AI is built for every type of hiring team, including staffing agencies, recruitment firms, executive search consultants, startup founders, enterprise talent acquisition teams, and Global Capability Centers.",
  },
  {
    question: "Is Huntlo AI recruitment software or an ATS?",
    answer:
      "Huntlo AI goes beyond traditional recruitment software and ATS platforms. It acts as an Agentic AI Hiring Infrastructure where AI agents automate repetitive recruiting tasks while people focus on relationships, judgment calls, and closing hires.",
  },
  {
    question: "Can Huntlo AI integrate with the tools my team already uses?",
    answer:
      "Yes. Huntlo AI complements existing ATS, recruitment CRM, and HRIS systems by adding AI-powered automation and agentic hiring workflows without replacing established processes.",
  },
];
