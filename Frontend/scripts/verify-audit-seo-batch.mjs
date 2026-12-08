/**
 * Verifies Best Title / Best Meta lengths and exact match for the P2 SEO audit batch.
 * Usage: node scripts/verify-audit-seo-batch.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const expected = [
  {
    id: "workforce-feedback",
    file: "lib/agents/employeePulseSurveys.ts",
    title: "AI Employee Pulse Surveys by Voice | Huntlo",
    meta: "Collect frontline employee feedback through short AI voice pulse surveys in their language, with results summarised for HR every cycle.",
  },
  {
    id: "logistics",
    file: "lib/industries/logisticsWarehousing.ts",
    title: "AI Voice Hiring for Logistics & Warehousing | Huntlo",
    meta: "Automate logistics hiring calls, warehouse worker screening, joining coordination and employee follow-ups with Huntlo's AI voice agents.",
  },
  {
    id: "ecommerce",
    file: "lib/industries/ecommerceQuickCommerce.ts",
    title: "AI Voice Hiring for Quick Commerce & Delivery | Huntlo",
    meta: "Screen delivery partners, confirm joining and keep riders engaged with AI voice calls built for quick commerce hiring volumes.",
  },
  {
    id: "retail",
    file: "lib/industries/retailQsr.ts",
    title: "AI Voice Hiring for Retail & QSR Teams | Huntlo",
    meta: "Keep every store and restaurant staffed: AI voice calls screen, schedule and onboard retail and QSR staff across locations in their language.",
  },
  {
    id: "bpo",
    file: "lib/industries/bpoCustomerSupport.ts",
    title: "AI Voice Screening for BPO & Support Hiring | Huntlo",
    meta: "Qualify BPO and customer support candidates with AI voice calls that test communication, check shifts and coordinate every next step.",
  },
  {
    id: "manufacturing",
    file: "lib/industries/manufacturing.ts",
    title: "AI Voice Hiring for Manufacturing Workforces | Huntlo",
    meta: "Connect plant hiring, joining coordination and workforce check-ins with AI voice agents that speak your workers' language.",
  },
  {
    id: "staffing",
    file: "lib/industries/staffingRecruitment.ts",
    title: "AI Staffing Agency Recruitment with Voice Agents | Huntlo",
    meta: "AI voice agents screen and follow up with candidates for every client requirement so staffing agencies fill more roles.",
  },
  {
    id: "demo",
    file: "lib/marketingPages.ts",
    title: "Book a Huntlo AI Voice Agent Demo | Huntlo",
    meta: "See Huntlo's AI voice agents screen candidates in Hindi and English. Book a demo and start a 7-day free trial.",
  },
  {
    id: "signup",
    file: "app/signup/layout.tsx",
    title: "Start Your Huntlo Free Trial | AI Voice Agents",
    meta: "Start a 7-day free trial of Huntlo AI voice agents. Call, screen and follow up with candidates in Hindi, English and regional languages.",
  },
  {
    id: "login",
    file: "app/login/layout.tsx",
    title: "Huntlo Login | AI Voice Agents for Hiring",
    meta: "Log in to Huntlo to manage AI voice agents, screening calls, transcripts and hiring workflows.",
  },
  {
    id: "screening",
    file: "lib/capabilityPages.ts",
    title: "AI Candidate Screening by Voice Call | Huntlo",
    meta: "Huntlo's AI voice agent calls every applicant, asks role-specific questions, checks availability and pay, then scores and shortlists with full transcripts.",
  },
  {
    id: "outreach",
    file: "lib/capabilityPages.ts",
    title: "AI Candidate Outreach: Voice, WhatsApp & Email | Huntlo",
    meta: "Reach candidates on the channel they answer: AI voice calls, WhatsApp and email sequences with timed follow-ups, reply tracking and recruiter handoff.",
  },
  {
    id: "learn",
    file: "lib/learnPages.ts",
    title: "AI Hiring Knowledge Centre: Voice AI & Agents | Huntlo",
    meta: "Plain-English guides to voice AI in hiring, AI recruiting agents, agentic hiring, candidate intelligence and how AI works alongside your ATS.",
  },
  {
    id: "agentic",
    file: "lib/learnPages.ts",
    title: "What Is Agentic Hiring? AI Agents in Recruiting | Huntlo",
    meta: "Agentic hiring means AI agents plan and complete multi-step hiring tasks, like screening calls and scheduling, under recruiter oversight.",
  },
  {
    id: "recruiting-agents",
    file: "lib/learnPages.ts",
    title: "What Are AI Recruiting Agents? Types & Limits | Huntlo",
    meta: "AI recruiting agents handle sourcing, voice screening, outreach and scheduling within limits recruiters set. Types, uses, limits and examples.",
  },
  {
    id: "conversation",
    file: "lib/learnPages.ts",
    title: "Conversation Intelligence in Recruitment Explained | Huntlo",
    meta: "Conversation intelligence analyses recruiter and AI voice calls, emails and messages to surface interest, questions, risks and next steps.",
  },
  {
    id: "vs-ats",
    file: "lib/learnPages.ts",
    title: "AI Hiring Platform vs ATS: Key Differences | Huntlo",
    meta: "An ATS records applications; AI hiring platforms find, call, screen and engage candidates. See the differences and how the two work together.",
  },
  {
    id: "research",
    file: "lib/researchPages.ts",
    title: "AI Hiring Research & Recruitment Benchmarks | Huntlo",
    meta: "Original research on AI voice screening, candidate response rates and recruitment benchmarks for India, the US and GCC hiring teams.",
  },
  {
    id: "gcc",
    file: "lib/industrySolutionPages.ts",
    title: "AI Hiring for Global Capability Centers | Huntlo",
    meta: "Build engineering, data and operations teams for your GCC with AI sourcing, voice screening and governed hiring workflows.",
  },
  {
    id: "enterprise",
    file: "lib/solutionPages.ts",
    title: "Enterprise Voice AI for High-Volume Hiring | Huntlo",
    meta: "Enterprise-grade AI voice agents for high-volume hiring: multilingual screening, scheduling and onboarding calls with security, audit trails and ATS sync.",
  },
];

let failed = 0;
for (const item of expected) {
  const text = fs.readFileSync(path.join(root, item.file), "utf8");
  const titleOk = text.includes(item.title);
  const metaOk = text.includes(item.meta);
  const titleLen = item.title.length;
  const metaLen = item.meta.length;
  const lengthOk = titleLen <= 60 && metaLen <= 160;
  const status = titleOk && metaOk && lengthOk ? "OK" : "FAIL";
  if (status === "FAIL") failed += 1;
  console.log(
    `${status} ${item.id} | title ${titleLen}/60 found=${titleOk} | meta ${metaLen}/160 found=${metaOk}`,
  );
}

const noindexFiles = ["app/login/layout.tsx", "app/signup/layout.tsx"];
for (const file of noindexFiles) {
  const text = fs.readFileSync(path.join(root, file), "utf8");
  const ok = text.includes("index: false");
  console.log(`${ok ? "OK" : "FAIL"} noindex ${file}`);
  if (!ok) failed += 1;
}

const ogFiles = [
  "public/og_image/solutions-workforce-feedback.jpg",
  "public/og_image/capabilities-ai-candidate-screening.jpg",
  "public/og_image/capabilities-ai-candidate-outreach.jpg",
  "public/og_image/industries-logistics-warehouse.jpg",
  "public/og_image/industries-ecommerce-qsr.jpg",
  "public/og_image/industries-retail-qsr.jpg",
  "public/og_image/industries-bpo-customer.jpg",
  "public/og_image/industries-manufacturing.jpg",
  "public/og_image/industries-staffing-recruitment.jpg",
  "public/og_image/demo-voice.jpg",
  "public/og_image/signup-voice.jpg",
  "public/og_image/login-voice.jpg",
  "public/og_image/learn-hub.jpg",
  "public/og_image/learn-what-is-agentic-hiring.jpg",
  "public/og_image/learn-what-are-ai-recruiting-agents.jpg",
  "public/og_image/learn-conversation-intelligence.jpg",
  "public/og_image/learn-ai-hiring-vs-ats.jpg",
  "public/og_image/research-hub.jpg",
  "public/og_image/solutions-global-capability-centers.jpg",
  "public/og_image/solutions-enterprise-hiring.jpg",
];
for (const file of ogFiles) {
  const ok = fs.existsSync(path.join(root, file));
  console.log(`${ok ? "OK" : "FAIL"} og ${file}`);
  if (!ok) failed += 1;
}

console.log(failed === 0 ? "\nAll checks passed." : `\n${failed} check(s) failed.`);
process.exit(failed === 0 ? 0 : 1);
