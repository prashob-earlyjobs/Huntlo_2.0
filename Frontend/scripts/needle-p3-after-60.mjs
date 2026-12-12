import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}
function readIf(rel) {
  const p = path.join(root, rel);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
}

const cap = read("lib/capabilityPages.ts");
const learn = read("lib/learnPages.ts");
const tools = read("lib/toolsPages.ts");
const sol = read("lib/industrySolutionPages.ts");
const sol2 = read("lib/solutionPages.ts");
const toolsPage = read("app/(marketing)/tools/page.tsx");
const learnPage = readIf("app/(marketing)/learn/[slug]/page.tsx");
const solPage = read("app/(marketing)/solutions/[slug]/page.tsx");
const toolsSlug = read("app/(marketing)/tools/[slug]/page.tsx");

function extractBlock(src, slug) {
  const i = src.indexOf(`slug: "${slug}"`);
  if (i < 0) return null;
  return src.slice(i, i + 2500);
}

const checks = [
  [
    "61",
    cap,
    "ai-candidate-engagement",
    [
      "AI Candidate Engagement Software | Huntlo",
      "Keep candidates informed between first interest",
      'canonical:',
    ],
  ],
  [
    "62",
    cap,
    "ai-interview-scheduling",
    ["AI confirmation calls", "AI Interview Scheduling Software | Huntlo", "voice"],
  ],
  [
    "66",
    cap,
    "ai-recruitment-analytics",
    [
      "AI Recruitment Analytics & Call Insights",
      "call connect rates",
      "connect rate",
      "completion rate",
      "avg call duration",
      "average call duration",
    ],
  ],
  [
    "67",
    cap,
    "recruitment-workflow-automation",
    [
      'canonical: "https://www.huntlo.ai/recruiting-workflow-automation"',
      "Recruitment Workflow Automation | Huntlo",
      "Connect sourcing, voice screening",
    ],
  ],
  [
    "68",
    learn,
    "what-is-ai-hiring-intelligence",
    [
      "What Is AI Hiring Intelligence? Definition | Huntlo",
      "AI hiring intelligence combines candidate, call",
      "author",
      "LEARN_EDITORIAL",
    ],
  ],
  [
    "69",
    learn,
    "what-is-candidate-intelligence",
    [
      "What Is Candidate Intelligence in Recruitment? | Huntlo",
      "evidence-based view of a candidate",
      "author",
    ],
  ],
  [
    "70",
    learn,
    "ai-hiring-orchestration",
    [
      "What Is AI Hiring Orchestration? | Huntlo",
      "coordinates AI agents, recruiters and systems",
      "Recruiting Workflows Explained",
    ],
  ],
  [
    "71",
    toolsPage + tools,
    null,
    [
      "Free Recruitment Calculators | Huntlo",
      "every formula and assumption shown",
      "voice AI screening cost",
      "collectionPage",
    ],
  ],
  [
    "72",
    tools,
    "cost-per-hire-calculator",
    [
      "Cost Per Hire Calculator: Free Formula | Huntlo",
      "ANSI/SHRM formula",
      "canonical",
      "WebApplication",
      "webApplication",
    ],
  ],
  [
    "74",
    sol + sol2,
    "rpo",
    [
      "AI Platform for RPO Providers | Huntlo",
      "AI voice screening",
      "per-client reporting",
    ],
  ],
  [
    "79",
    sol + sol2,
    "bpo-recruitment",
    [
      "AI BPO Recruitment Software for Volume Hiring | Huntlo",
      "AI voice calls that check communication",
      "canonical",
    ],
  ],
  [
    "81",
    sol + sol2,
    "recruitment-firms",
    [
      "AI Hiring Infrastructure for Recruitment Firms | Huntlo",
      "Automate sourcing, AI voice screening",
      "Agentic AI Hiring Infrastructure for Recruitment Firms",
    ],
  ],
  [
    "82",
    sol + sol2,
    "startups",
    [
      "AI Hiring for Startups Without a Recruiting Team | Huntlo",
      "screens by AI voice call",
      "AI video interviews",
    ],
  ],
];

for (const [id, src, slug, needles] of checks) {
  const block = slug ? extractBlock(src, slug) || src : src;
  console.log(`\n#${id} ${slug || "tools-hub"}`);
  for (const n of needles) {
    console.log(`${block.includes(n) ? "OK" : "MISS"}: ${n.slice(0, 100)}`);
  }
}

console.log("\n--- learn page hooks ---");
console.log(learnPage.match(/JsonLd|articleGraph|author|DefinedTerm|reviewedBy/g)?.slice(0, 40));

console.log("\n--- tools hub hooks ---");
console.log(
  toolsPage.match(/title:|description:|JsonLd|collectionPage|Free Recruitment|Huntlo/g)?.slice(0, 40)
);

console.log("\n--- tools slug hooks ---");
console.log(toolsSlug.match(/JsonLd|webApplication|WebApplication|canonical|faqPage/g)?.slice(0, 30));

console.log("\n--- solutions slug hooks ---");
console.log(solPage.match(/JsonLd|voiceService|Service|canonical|faqPage/g)?.slice(0, 30));
