import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

const checks = [
  {
    id: "43-recruiting-workflow",
    files: [
      "lib/recruitingWorkflowAutomation.ts",
      "app/(marketing)/recruiting-workflow-automation/page.tsx",
      "lib/capabilityPages.ts",
    ],
    title: "Recruiting Workflow Automation Software | Huntlo",
    meta: "Automate recruiting workflows from first call to offer: AI voice screening, scheduling and follow-ups triggered by candidate actions.",
    jsonLd: ["voiceProductGraphJsonLd"],
    extra: [
      [
        'canonical: "https://www.huntlo.ai/recruiting-workflow-automation"',
        "lib/capabilityPages.ts",
      ],
    ],
  },
  {
    id: "44-automated-follow-up",
    files: [
      "lib/automatedCandidateFollowUp.ts",
      "app/(marketing)/automated-candidate-follow-up/page.tsx",
    ],
    title: "Automated Candidate Follow-Up Software | Huntlo",
    meta: "Recruiter-led automated follow-up with clear cadence, stop conditions and human takeover when a candidate replies, calls back or opts out.",
    jsonLd: ["voiceProductGraphJsonLd"],
    extra: [
      [
        'canonical: "https://www.huntlo.ai/follow-up-automation"',
        "lib/automatedCandidateFollowUp.ts",
      ],
    ],
  },
  {
    id: "45-gcc-hiring-platform",
    files: ["lib/gccHiringPlatform.ts", "app/(marketing)/gcc-hiring-platform/page.tsx"],
    title: "GCC Hiring Platform for Enterprise Teams | Huntlo",
    meta: "One hiring platform for every GCC workflow: sourcing, voice screening, interviews and recruiter operations with enterprise governance.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "46-ai-recruiting-gccs",
    files: ["lib/aiRecruitingForGccs.ts", "app/(marketing)/ai-recruiting-for-gccs/page.tsx"],
    title: "AI Recruiting for GCCs: More Hires per Recruiter | Huntlo",
    meta: "AI recruiting built for GCCs: voice screening, sourcing and scheduling agents that raise recruiter output without replacing recruiters.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "47-gcc-talent-intelligence",
    files: ["lib/gccTalentIntelligence.ts", "app/(marketing)/gcc-talent-intelligence/page.tsx"],
    title: "GCC Talent Intelligence Platform | Huntlo",
    meta: "Talent intelligence for GCC hiring: skills supply, candidate intent, pipeline health and recruiter productivity in one view.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "50-concern-identification",
    files: [
      "lib/solutions/concernIdentification.ts",
      "app/(v2)/solutions/concern-identification/page.tsx",
    ],
    title: "AI Employee Concern Identification | Huntlo",
    meta: "Surface employee concerns early through AI voice conversations, organise them by theme and route each one to HR for timely human review.",
    jsonLd: ["voiceServiceGraphJsonLd"],
    extra: [["Responsible AI: humans review every flagged concern", "lib/solutions/concernIdentification.ts"]],
  },
  {
    id: "51-industries",
    files: ["lib/industries/industriesOverview.ts", "app/(v2)/industries/page.tsx"],
    title: "Industries: Voice AI Hiring by Sector | Huntlo",
    meta: "AI voice hiring for logistics, quick commerce, retail and QSR, BPO, manufacturing and staffing, with workflows tuned to each workforce.",
    jsonLd: ["collectionPageGraphJsonLd"],
  },
  {
    id: "52-resources",
    files: ["lib/resources/resourcesHub.ts", "app/(v2)/resources/page.tsx"],
    title: "Resources: Voice AI Hiring Guides & Tools | Huntlo",
    meta: "Guides, research, calculators and comparisons on voice AI in hiring, recruiting automation and HR workflows, for TA and HR leaders.",
    jsonLd: ["collectionPageGraphJsonLd"],
  },
  {
    id: "53-docs",
    files: ["lib/marketingPages.ts", "app/(marketing)/docs/page.tsx"],
    title: "Huntlo Docs: Voice Agents, Integrations & API",
    meta: "Product documentation for Huntlo: set up AI voice agents, call flows, telephony, ATS integrations, sourcing and outreach.",
    jsonLd: ["collectionPageGraphJsonLd"],
    extra: [["Voice agents", "app/(marketing)/docs/page.tsx"]],
  },
  {
    id: "54-contact",
    files: ["lib/marketingPages.ts", "app/(marketing)/contact/page.tsx"],
    title: "Contact Huntlo: Sales, Support & Partnerships",
    meta: "Talk to Huntlo about AI voice agents for hiring and HR, demos, partnerships or support. Our team in Bangalore usually replies within one business day.",
    jsonLd: ["contactPageJsonLd", "organizationJsonLd"],
  },
  {
    id: "55-human-ai-hiring",
    files: ["lib/platformCategoryPages.ts", "components/landing/platform-category/PlatformCategoryJsonLd.tsx"],
    title: "Human + AI Hiring: AI Calls, Recruiters Decide | Huntlo",
    meta: "Human + AI hiring is Huntlo's model: AI voice agents do the repetitive calls and screening, recruiters make every hiring decision.",
    jsonLd: ["voiceProductGraphJsonLd"],
  },
  {
    id: "56-autonomous-recruiting",
    files: [
      "lib/platformCategoryPages.ts",
      "components/landing/platform-category/PlatformCategoryJsonLd.tsx",
    ],
    title: "Autonomous Recruiting with Human Oversight | Huntlo",
    meta: "AI agents run repetitive recruiting steps such as screening calls, follow-ups and scheduling, inside guardrails your recruiters set and review.",
    jsonLd: ["voiceProductGraphJsonLd"],
    extra: [
      ["canonical: `https://www.huntlo.ai${page.path}`", "lib/platformCategoryPages.ts"],
      ['"autonomous-recruiting"', "components/landing/platform-category/PlatformCategoryJsonLd.tsx"],
    ],
  },
  {
    id: "57-future-hiring",
    files: [
      "lib/platformCategoryPages.ts",
      "components/landing/platform-category/PlatformCategoryJsonLd.tsx",
    ],
    title: "The Future of Hiring Infrastructure Is Voice | Huntlo",
    meta: "Why hiring is moving from disconnected tools to connected AI infrastructure, and why voice is becoming its main interface for frontline and volume hiring.",
    jsonLd: ["articleGraphJsonLd"],
  },
  {
    id: "58-ai-candidate-sourcing",
    files: ["lib/capabilityPages.ts", "app/(marketing)/capabilities/[slug]/page.tsx"],
    title: "AI Candidate Sourcing Software: Features | Huntlo",
    meta: "How Huntlo's AI sourcing works: natural-language role criteria, multi-source search, fit ranking and one-click handoff to AI voice outreach.",
    jsonLd: ["voiceProductGraphJsonLd"],
    extra: [['h1: "AI Candidate Sourcing Software: Find Fit Faster"', "lib/capabilityPages.ts"]],
  },
  {
    id: "59-vibe-sourcing",
    files: ["lib/capabilityPages.ts", "app/(marketing)/capabilities/[slug]/page.tsx"],
    title: "Vibe Sourcing Feature: How It Works | Huntlo",
    meta: "How Vibe Sourcing works: describe the ideal hire in plain language and Huntlo ranks candidates by intent, context and working style.",
    jsonLd: ["voiceProductGraphJsonLd"],
    extra: [
      ['canonical: "https://www.huntlo.ai/vibe-sourcing"', "lib/capabilityPages.ts"],
      ['slug === "vibe-sourcing"', "app/(marketing)/capabilities/[slug]/page.tsx"],
    ],
  },
];

let failed = 0;
for (const c of checks) {
  const gaps = [];
  let all = "";
  for (const f of c.files) {
    const p = path.join(root, f);
    if (!fs.existsSync(p)) {
      gaps.push(`missing file ${f}`);
      continue;
    }
    all += read(f) + "\n";
  }
  if (c.title && !all.includes(c.title)) gaps.push(`title missing: ${c.title}`);
  if (c.meta && !all.includes(c.meta)) gaps.push(`meta missing: ${c.meta.slice(0, 50)}…`);
  for (const j of c.jsonLd || []) {
    if (!all.includes(j)) gaps.push(`jsonLd missing: ${j}`);
  }
  for (const [needle, file] of c.extra || []) {
    const content = file ? read(file) : all;
    if (!content.includes(needle)) gaps.push(`extra missing in ${file || "bundle"}: ${needle}`);
  }
  if (gaps.length) {
    failed++;
    console.log(`FAIL ${c.id}`);
    for (const g of gaps) console.log(`  - ${g}`);
  } else {
    console.log(`OK   ${c.id}`);
  }
}

console.log(failed ? `\n${failed} check(s) failed` : "\nAll P3 41-60 need-fix rows verified");
process.exit(failed ? 1 : 0);
