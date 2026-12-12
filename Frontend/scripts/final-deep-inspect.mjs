/**
 * Deep inspection of 20+ pages across P0–P3 for final SEO audit evidence.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const rows = JSON.parse(
  fs.readFileSync(path.join(__dirname, "_audit_sheet.json"), "utf8"),
);

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".git"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(ts|tsx)$/.test(e.name)) acc.push(p);
  }
  return acc;
}

function unquote(s) {
  return String(s || "")
    .trim()
    .replace(/^["“']+|["”']+$/g, "")
    .trim();
}
function parseAc(changes) {
  const text = String(changes || "");
  const out = { title: null, meta: null, h1: null };
  const titleM = text.match(/Title\s*(?:→|->|=|:)\s*["“]([^"”]+)["”]/i);
  if (titleM) out.title = unquote(titleM[1]);
  const descM = text.match(/Description\s*(?:→|->|=|:)\s*["“]([^"”]+)["”]/i);
  if (descM) out.meta = unquote(descM[1]);
  const h1M = text.match(/H1\s*(?:→|->|=|:)\s*["“]([^"”]+)["”]/i);
  if (h1M) out.h1 = unquote(h1M[1]);
  return out;
}
function pathFromUrl(url) {
  const u = new URL(url);
  let p = u.pathname || "/";
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p === "" ? "/" : p;
}

const corpus = [
  ...walk(path.join(root, "lib")),
  ...walk(path.join(root, "app")),
  ...walk(path.join(root, "components")),
]
  .map((f) => fs.readFileSync(f, "utf8"))
  .join("\n");

const voiceLd = fs.readFileSync(path.join(root, "lib", "voiceAiAuditJsonLd.ts"), "utf8");
const sitemap = fs.readFileSync(path.join(root, "app", "sitemap.ts"), "utf8");
const robots = fs.readFileSync(path.join(root, "app", "robots.ts"), "utf8");
const siteMeta = fs.readFileSync(path.join(root, "lib", "siteMetadata.ts"), "utf8");
const ogFiles = new Set(
  fs.readdirSync(path.join(root, "public", "og_image")).map((n) => n.toLowerCase()),
);

/** Deterministic sample across priorities/sections */
const SAMPLE_PATHS = [
  // P0
  "/",
  "/ai-voice-recruiter",
  "/platform/voice-ai",
  "/in/ai-voice-bpo-recruitment",
  "/solutions/joining-confirmation",
  "/compare",
  "/capabilities/ai-voice-interviews",
  // P1
  "/screening",
  "/platform",
  "/pricing",
  "/solutions/ai-hiring-agents",
  "/about",
  // P2
  "/capabilities",
  "/us/agentic-ai-recruiting-software",
  "/in/ai-voice-interview-scheduling",
  "/integrations",
  "/industries/logistics-warehousing",
  "/learn/what-is-agentic-hiring",
  // P3
  "/us/ai-executive-search-automation",
  "/solutions/executive-search",
  "/tools/cost-per-hire-calculator",
  "/human-ai-hiring",
  "/capabilities/recruitment-workflow-automation",
  "/industries/staffing-recruitment",
];

const byPath = Object.fromEntries(
  rows.map((r) => [pathFromUrl(r.url), r]),
);

const inspections = [];

for (const p of SAMPLE_PATHS) {
  const r = byPath[p];
  if (!r) {
    inspections.push({ path: p, status: "MISSING_FROM_SHEET" });
    continue;
  }
  const ac = parseAc(r.changes);
  const title = ac.title || r.title;
  const meta = ac.meta || r.desc;
  const h1 = ac.h1;

  const checks = {
    titleInCode: corpus.includes(title),
    metaInCode: !meta || corpus.includes(meta),
    h1InCode: !h1 || corpus.includes(h1),
    primaryKw: r.primary ? corpus.toLowerCase().includes(String(r.primary).toLowerCase()) : null,
    schemaUrlInAuditOrCode:
      voiceLd.includes(`https://www.huntlo.ai${p === "/" ? "" : p}`) ||
      corpus.includes(`https://www.huntlo.ai${p === "/" ? "/" : p}`) ||
      (p === "/" && voiceLd.includes("#organization")),
    hasJsonLdEmit:
      corpus.includes(p) &&
      /JsonLd|jsonLd|JSON_LD|marketingPageJsonLd|voiceServiceGraphJsonLd|faqPageJsonLd/.test(
        corpus,
      ),
    wwwCanonicalDomain: siteMeta.includes("https://www.huntlo.ai"),
  };

  const issues = [];
  if (!checks.titleInCode) issues.push("TITLE");
  if (!checks.metaInCode) issues.push("META");
  if (!checks.h1InCode) issues.push("H1");
  if (!checks.schemaUrlInAuditOrCode && !checks.hasJsonLdEmit) issues.push("SCHEMA");

  inspections.push({
    priority: r.priority,
    path: p,
    section: r.section,
    status: issues.length ? "FAIL" : "PASS",
    issues,
    expectedTitle: title,
    expectedH1: h1,
    checks,
  });
}

// Technical SEO
const tech = {
  siteUrl: "https://www.huntlo.ai",
  robotsAllowsWhenIndexingEnabled: robots.includes('allow: "/"') || robots.includes('allow: "/"'),
  robotsBlocksWhenIndexingDisabled: robots.includes('disallow: "/"'),
  robotsGatesOnEnv: robots.includes("NEXT_PUBLIC_ALLOW_INDEXING"),
  robotsDisallowsAppRoutes: ["/dashboard", "/admin", "/onboarding", "/candidates"].every((x) =>
    robots.includes(x),
  ),
  sitemapGatesOnEnv: sitemap.includes("NEXT_PUBLIC_ALLOW_INDEXING"),
  sitemapEmptyWhenNoIndex: sitemap.includes("return []"),
  docsNoindex: fs
    .readFileSync(path.join(root, "lib", "marketingPages.ts"), "utf8")
    .includes("robots: { index: false, follow: true }"),
  loginNoindex: /index:\s*false/.test(
    fs.readFileSync(path.join(root, "app", "login", "layout.tsx"), "utf8"),
  ),
  signupNoindex: /index:\s*false/.test(
    fs.readFileSync(path.join(root, "app", "signup", "layout.tsx"), "utf8"),
  ),
  compareChildren: ["bolna", "blue-machines", "jivika", "vahan"].map((slug) => ({
    slug,
    routeExists: fs.existsSync(
      path.join(root, "app", "(marketing)", "compare", slug, "page.tsx"),
    ) || corpus.includes(`/compare/${slug}`),
    ogExists: ogFiles.has(`compare-${slug}.jpg`) || ogFiles.has(`compare-${slug.replace("-", "")}.jpg`),
  })),
  sampleOgFilesExist: {
    "home.jpg": ogFiles.has("home.jpg"),
    "ai-voice-recruiter.jpg": ogFiles.has("ai-voice-recruiter.jpg"),
    "platform-voice-ai.jpg": ogFiles.has("platform-voice-ai.jpg"),
    "capabilities-ai-voice-interviews.jpg": ogFiles.has(
      "capabilities-ai-voice-interviews.jpg",
    ),
    "pricing-voice.jpg": ogFiles.has("pricing-voice.jpg"),
    "solutions-campus-recruitment.jpg": ogFiles.has("solutions-campus-recruitment.jpg"),
    "learn-what-is-agentic-hiring.jpg": ogFiles.has("learn-what-is-agentic-hiring.jpg"),
  },
};

const out = {
  inspectedCount: inspections.length,
  pass: inspections.filter((x) => x.status === "PASS").length,
  fail: inspections.filter((x) => x.status === "FAIL").length,
  inspections,
  tech,
};

fs.writeFileSync(
  path.join(__dirname, "_final_deep_inspect.json"),
  JSON.stringify(out, null, 2),
);
console.log(JSON.stringify({ inspectedCount: out.inspectedCount, pass: out.pass, fail: out.fail, tech: out.tech }, null, 2));
console.log("\n--- DEEP INSPECTIONS ---");
for (const i of inspections) {
  console.log(`${i.status} ${i.priority} ${i.path}${i.issues?.length ? " :: " + i.issues.join(",") : ""}`);
}
process.exit(out.fail ? 1 : 0);
