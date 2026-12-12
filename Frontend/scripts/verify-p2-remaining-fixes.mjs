import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const checks = [
  {
    id: 41,
    file: "lib/agents/interviewSchedulingAgent.ts",
    title: "AI Interview Coordination Calls | Huntlo",
    meta: "AI voice agents confirm interview slots, remind candidates, handle reschedules and update recruiters, so more scheduled interviews actually happen.",
    jsonldRoute: "app/(v2)/solutions/interview-coordination/page.tsx",
    helper: "voiceServiceGraphJsonLd",
  },
  {
    id: 42,
    file: "lib/agents/preJoiningEngagement.ts",
    title: "Pre-Joining Engagement Calls with AI | Huntlo",
    meta: "Keep offer-accepted candidates engaged until Day 1 with AI voice check-ins, reminders and document follow-ups that flag drop-off risk early.",
    jsonldRoute: "app/(v2)/solutions/pre-joining-follow-ups/page.tsx",
    helper: "voiceServiceGraphJsonLd",
  },
  {
    id: 52,
    file: "lib/marketingPages.ts",
    title: "Watch the Huntlo Demo: AI Voice Agents in Action",
    meta: "Hear a Huntlo AI voice agent screen a candidate, book an interview and log the outcome, then see sourcing and workflows in the same demo.",
    jsonldRoute: "app/(marketing)/demo/page.tsx",
    helper: "videoObjectJsonLd",
  },
  {
    id: 53,
    file: "app/signup/layout.tsx",
    title: "Sign Up for Huntlo",
    meta: "Create your Huntlo account and start a free 7-day trial of AI voice agents for hiring.",
    noindex: true,
    noJsonLd: true,
  },
  {
    id: 54,
    file: "app/login/layout.tsx",
    title: "Log In to Huntlo",
    meta: "Log in to your Huntlo workspace.",
    noindex: true,
    noJsonLd: true,
  },
  {
    id: 56,
    file: "lib/capabilityPages.ts",
    title: "AI Candidate Outreach Automation Software | Huntlo",
    meta: "How Huntlo outreach works: personalised multi-touch sequences across AI voice, WhatsApp and email, built from each profile and stopped on reply.",
    jsonldRoute: "app/(marketing)/capabilities/[slug]/page.tsx",
    helper: "voiceProductGraphJsonLd",
  },
  {
    id: 57,
    file: "lib/learnPages.ts",
    title: "AI Hiring Knowledge Centre: Voice AI & Agents | Huntlo",
    mustInclude: ["ai-phone-screening-guide", "what-is-voice-ai-recruiting", "voice-ai-hiring-india"],
    jsonldRoute: "app/(marketing)/learn/page.tsx",
    helper: "collectionPageGraphJsonLd",
  },
  {
    id: 64,
    file: "lib/solutionPages.ts",
    title: "Enterprise Voice AI for High-Volume Hiring | Huntlo",
    meta: "Enterprise-grade AI voice agents for high-volume hiring: multilingual screening, scheduling and onboarding calls with security, audit trails and ATS sync.",
    mustInclude: ["Audit trails", "activity logging"],
    jsonldRoute: "app/(marketing)/solutions/[slug]/page.tsx",
    helper: "voiceServiceGraphJsonLd",
  },
];

let failed = 0;
for (const c of checks) {
  const text = fs.readFileSync(path.join(root, c.file), "utf8");
  const titleOk = !c.title || text.includes(c.title);
  const metaOk = !c.meta || text.includes(c.meta);
  const includeOk = !(c.mustInclude || []).some((s) => !text.includes(s));
  let jsonOk = true;
  if (c.jsonldRoute) {
    const route = fs.readFileSync(path.join(root, c.jsonldRoute), "utf8");
    jsonOk = route.includes("JsonLd") && (!c.helper || route.includes(c.helper));
  }
  if (c.noJsonLd) {
    jsonOk = !text.includes("JsonLd");
  }
  if (c.noindex) {
    jsonOk = jsonOk && /index:\s*false/.test(text);
  }
  const ok = titleOk && metaOk && includeOk && jsonOk;
  if (!ok) failed++;
  console.log(
    `#${c.id} ${ok ? "OK" : "FAIL"} title=${titleOk} meta=${metaOk} include=${includeOk} jsonld=${jsonOk}`
  );
}

console.log(failed === 0 ? "\nALL REMAINING FIXES OK" : `\n${failed} CHECK(S) FAILED`);
process.exit(failed === 0 ? 0 : 1);
