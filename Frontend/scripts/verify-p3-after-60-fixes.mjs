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
    id: "61-candidate-engagement",
    files: ["lib/capabilityPages.ts", "app/(marketing)/capabilities/[slug]/page.tsx"],
    must: [
      "AI Candidate Engagement Software | Huntlo",
      "Keep candidates informed between first interest and interview with AI follow-up calls",
      'canonical: "https://www.huntlo.ai/capabilities/ai-candidate-engagement"',
      "voiceProductGraphJsonLd",
    ],
  },
  {
    id: "62-interview-scheduling",
    files: ["lib/capabilityPages.ts", "app/(marketing)/capabilities/[slug]/page.tsx"],
    must: [
      "AI Interview Scheduling Software | Huntlo",
      "AI confirmation calls",
      "AI voice confirmation",
      "voiceProductGraphJsonLd",
    ],
  },
  {
    id: "66-recruitment-analytics",
    files: ["lib/capabilityPages.ts"],
    must: [
      "AI Recruitment Analytics & Call Insights | Huntlo",
      "call connect rates",
      "connect rate",
      "completion rate",
      "Avg call duration",
      "average call duration",
    ],
  },
  {
    id: "67-workflow-canonical",
    files: ["lib/capabilityPages.ts"],
    must: [
      'canonical: "https://www.huntlo.ai/recruiting-workflow-automation"',
      "Recruitment Workflow Automation | Huntlo",
      "Connect sourcing, voice screening, outreach and scheduling with engagement-based triggers",
      'slug: "recruitment-workflow-automation"',
    ],
  },
  {
    id: "68-hiring-intelligence-author",
    files: [
      "lib/learnPages.ts",
      "app/(marketing)/learn/[slug]/page.tsx",
      "lib/jsonLd.ts",
    ],
    must: [
      "What Is AI Hiring Intelligence? Definition | Huntlo",
      "Definition, examples and how it works.",
      "LEARN_EDITORIAL_AUTHOR",
      "LEARN_EDITORIAL_REVIEWER",
      "reviewerName",
      "reviewedBy",
      "articleGraphJsonLd",
    ],
  },
  {
    id: "69-candidate-intelligence-author",
    files: ["lib/learnPages.ts", "app/(marketing)/learn/[slug]/page.tsx"],
    must: [
      "What Is Candidate Intelligence in Recruitment? | Huntlo",
      "evidence-based view of a candidate's skills, interest, availability",
      "reviewer: LEARN_EDITORIAL_REVIEWER",
    ],
  },
  {
    id: "70-hiring-orchestration-title",
    files: ["lib/learnPages.ts"],
    must: [
      "What Is AI Hiring Orchestration? | Huntlo",
      "coordinates AI agents, recruiters and systems so candidates move between stages without manual chasing.",
    ],
    mustNot: ["Recruiting Workflows Explained"],
  },
  {
    id: "71-tools-brand",
    files: ["lib/toolsPages.ts", "app/(marketing)/tools/page.tsx"],
    must: [
      "Free Recruitment Calculators | Huntlo",
      "every formula and assumption shown so you can check the maths",
      "voice AI screening cost",
      "collectionPageGraphJsonLd",
    ],
  },
  {
    id: "72-cost-per-hire-schema",
    files: [
      "lib/toolsPages.ts",
      "app/(marketing)/tools/[slug]/page.tsx",
      "lib/jsonLd.ts",
    ],
    must: [
      "Cost Per Hire Calculator: Free Formula | Huntlo",
      "ANSI/SHRM formula",
      "webApplicationJsonLd",
      "breadcrumbJsonLd",
    ],
  },
  {
    id: "74-rpo-voice",
    files: ["lib/industrySolutionPages.ts", "app/(marketing)/solutions/[slug]/page.tsx"],
    must: [
      "AI Platform for RPO Providers | Huntlo",
      "AI voice screening",
      "per-client reporting",
      "voiceServiceGraphJsonLd",
    ],
  },
  {
    id: "79-bpo-canonical",
    files: ["lib/industrySolutionPages.ts", "app/(marketing)/solutions/[slug]/page.tsx"],
    must: [
      "AI BPO Recruitment Software for Volume Hiring | Huntlo",
      "AI voice calls that check communication",
      'canonical: "https://www.huntlo.ai/solutions/bpo-recruitment"',
      "canonical: page.seo.canonical",
    ],
  },
  {
    id: "81-recruitment-firms-title",
    files: [
      "lib/solutionPages.ts",
      "components/landing/solutions/LegacySolutionPage.tsx",
    ],
    must: [
      "AI Hiring Infrastructure for Recruitment Firms | Huntlo",
      "Automate sourcing, AI voice screening and follow-ups for recruitment firms",
      "voiceServiceGraphJsonLd",
    ],
    mustNot: ["Agentic AI Hiring Infrastructure for Recruitment Firms | Huntlo AI"],
  },
  {
    id: "82-startups-meta",
    files: [
      "lib/solutionPages.ts",
      "components/landing/solutions/LegacySolutionPage.tsx",
    ],
    must: [
      "AI Hiring for Startups Without a Recruiting Team | Huntlo",
      "screens by AI voice call and schedules interviews so founders only meet the best candidates",
      "voiceServiceGraphJsonLd",
    ],
  },
];

let failed = 0;
for (const check of checks) {
  const all = check.files.map((f) => read(f)).join("\n");
  const missing = (check.must || []).filter((s) => !all.includes(s));
  const unwanted = (check.mustNot || []).filter((s) => all.includes(s));
  if (missing.length || unwanted.length) {
    failed += 1;
    console.log(`FAIL ${check.id}`);
    for (const m of missing) console.log(`  missing: ${m.slice(0, 100)}`);
    for (const u of unwanted) console.log(`  unwanted: ${u.slice(0, 100)}`);
  } else {
    console.log(`PASS ${check.id}`);
  }
}

if (failed) {
  console.log(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log(`\nAll ${checks.length} checks passed`);
