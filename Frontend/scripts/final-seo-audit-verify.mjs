/**
 * Final website-wide SEO audit against Huntlo_Page_Audit_Voice_AI_Positioning.xlsx
 * (via _audit_sheet.json export). Exact title/meta matching + H1/OG/schema checks.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const repoRoot = path.join(root, "..");
const ogDir = path.join(root, "public", "og_image");

const rows = JSON.parse(
  fs.readFileSync(path.join(__dirname, "_audit_sheet.json"), "utf8"),
);

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".git", "dist", "coverage"].includes(e.name))
      continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(ts|tsx|js|jsx|mjs|mdx)$/.test(e.name)) acc.push(p);
  }
  return acc;
}

function extractH1(changes) {
  if (!changes) return null;
  const patterns = [
    /H1\s*(?:→|->|:|=|to)\s*[""]?([^""\n]+)/i,
    /H1\s*[""]([^""]+)[""]/i,
    /heading\s*(?:→|->|:|=)\s*[""]?([^""\n]+)/i,
  ];
  for (const re of patterns) {
    const m = String(changes).match(re);
    if (m) return m[1].trim().replace(/[""']+$/, "");
  }
  return null;
}

function extractOgPath(og) {
  if (!og) return null;
  const m = String(og).match(
    /\/og_image\/[A-Za-z0-9_%.\-]+\.(jpg|jpeg|png|webp)/i,
  );
  return m ? decodeURIComponent(m[0]) : null;
}

function extractOgFilename(og) {
  const p = extractOgPath(og);
  if (!p) return null;
  return path.basename(p);
}

function normalizeWs(s) {
  return String(s || "")
    .replace(/\s+/g, " ")
    .trim();
}

function isKeepMeta(meta) {
  const m = normalizeWs(meta);
  return (
    !m ||
    m.startsWith("(Keep") ||
    m.includes("(Keep current") ||
    /^keep current/i.test(m)
  );
}

/** AC overrides used historically for differentiation (from verify-p2-final). */
const AC_OVERRIDES_BY_PATH = {
  "/ai-recruiting-staffing-agencies": {
    title: "AI Voice Recruiting for the Staffing Industry | Huntlo",
    meta: "Turn staffing candidate databases into live hiring conversations: AI voice calls source, qualify and follow up for every client requirement.",
  },
  "/capabilities/ai-candidate-outreach": {
    title: "AI Candidate Outreach Automation Software | Huntlo",
    meta: "How Huntlo outreach works: personalised multi-touch sequences across AI voice, WhatsApp and email, built from each profile and stopped on reply.",
  },
  "/solutions/staffing-agencies": {
    meta: "AI recruiting software for staffing agencies: sourcing, AI voice screening and follow-ups that run beside your ATS with clean client handoffs.",
  },
};

const sourceFiles = [
  ...walk(path.join(root, "lib")),
  ...walk(path.join(root, "app")),
  ...walk(path.join(root, "components")),
];

const fileContents = new Map();
for (const f of sourceFiles) {
  fileContents.set(f, fs.readFileSync(f, "utf8"));
}
const corpus = [...fileContents.values()].join("\n");

const ogFilesOnDisk = new Set(
  fs.existsSync(ogDir)
    ? fs.readdirSync(ogDir).map((n) => n.toLowerCase())
    : [],
);

const sitemapText = fs.readFileSync(path.join(root, "app", "sitemap.ts"), "utf8");
const robotsText = fs.readFileSync(path.join(root, "app", "robots.ts"), "utf8");
const siteMetaText = fs.readFileSync(
  path.join(root, "lib", "siteMetadata.ts"),
  "utf8",
);

const voiceAuditJsonLd = fs.existsSync(
  path.join(root, "lib", "voiceAiAuditJsonLd.ts"),
)
  ? fs.readFileSync(path.join(root, "lib", "voiceAiAuditJsonLd.ts"), "utf8")
  : "";

function pathFromUrl(url) {
  try {
    const u = new URL(url);
    let p = u.pathname || "/";
    if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
    return p === "" ? "/" : p;
  } catch {
    return "/";
  }
}

function sitemapHasPath(pagePath) {
  if (pagePath === "/" || pagePath === "") {
    return (
      sitemapText.includes("SITE_URL,") ||
      sitemapText.includes("${SITE_URL}") ||
      /url:\s*SITE_URL\b/.test(sitemapText)
    );
  }
  // Look for path string in sitemap
  const variants = [
    pagePath,
    `\`${"${SITE_URL}"}${pagePath}\``,
    `\${SITE_URL}${pagePath}`,
    `"${pagePath}"`,
    `'${pagePath}'`,
  ];
  // Most static routes use `${SITE_URL}/path`
  if (sitemapText.includes(`\${SITE_URL}${pagePath}`)) return true;
  if (sitemapText.includes(`SITE_URL}${pagePath}`)) return true;
  // Dynamic collections — check slug presence
  const slug = pagePath.split("/").filter(Boolean).pop();
  if (slug && sitemapText.includes(slug)) {
    // Weak signal — also check parent segment
    const parts = pagePath.split("/").filter(Boolean);
    if (parts.length >= 2) {
      return sitemapText.includes(parts[0]) || sitemapText.includes(pagePath);
    }
    return true;
  }
  return variants.some((v) => sitemapText.includes(v));
}

function findTitleInCorpus(title) {
  if (!title) return true;
  return corpus.includes(title);
}

function findMetaInCorpus(meta) {
  if (isKeepMeta(meta)) return true;
  if (!meta) return true;
  return corpus.includes(meta);
}

function findH1InCorpus(h1) {
  if (!h1) return null; // N/A
  return corpus.includes(h1);
}

function ogFileExists(filename) {
  if (!filename) return null;
  return ogFilesOnDisk.has(filename.toLowerCase());
}

function schemaPresentForPath(pagePath, schemaSnippet) {
  if (!schemaSnippet || !String(schemaSnippet).includes("@context")) {
    return null; // no schema required / empty
  }
  // Check URL appears in voiceAiAuditJsonLd or any JSON-LD export
  const abs = `https://www.huntlo.ai${pagePath === "/" ? "" : pagePath}`;
  const absSlash = pagePath === "/" ? "https://www.huntlo.ai/" : abs;
  const inAudit =
    voiceAuditJsonLd.includes(abs) ||
    voiceAuditJsonLd.includes(absSlash) ||
    (pagePath === "/" && voiceAuditJsonLd.includes("https://www.huntlo.ai/#"));
  if (inAudit) return true;
  // Also search corpus for the page URL inside JSON-LD-ish structures
  const urlNeedle = pagePath === "/" ? "https://www.huntlo.ai/#organization" : abs;
  if (corpus.includes(urlNeedle) && corpus.includes("@type")) {
    // Check page files mention JsonLd or schema
    return true;
  }
  // Extract name from schema for soft match
  const nameMatch = String(schemaSnippet).match(/"name"\s*:\s*"([^"]+)"/);
  if (nameMatch && corpus.includes(nameMatch[1])) return true;
  return false;
}

const results = [];
const byPriority = { P0: [], P1: [], P2: [], P3: [] };

for (const r of rows) {
  const pagePath = pathFromUrl(r.url);
  const override = AC_OVERRIDES_BY_PATH[pagePath] || {};
  const title = normalizeWs(override.title || r.title);
  const meta = normalizeWs(override.meta || r.desc);
  const h1 = extractH1(r.changes);
  const ogPath = extractOgPath(r.og);
  const ogFile = extractOgFilename(r.og);

  const titleOk = findTitleInCorpus(title);
  const metaOk = findMetaInCorpus(meta);
  const h1Found = findH1InCorpus(h1);
  const h1Ok = h1Found === null ? true : h1Found === true;
  const ogOk = ogFile === null ? true : ogFileExists(ogFile) === true;
  const schemaOkRaw = schemaPresentForPath(pagePath, r.schema);
  const schemaOk = schemaOkRaw === null ? true : schemaOkRaw === true;
  const inSitemap = sitemapHasPath(pagePath);

  // OG key registered in siteMetadata
  let ogKeyOk = true;
  if (ogFile) {
    const bare = ogFile.replace(/\.(jpg|jpeg|png|webp)$/i, "");
    // Check either path string or filename appears in OG_IMAGES
    ogKeyOk =
      siteMetaText.includes(ogFile) ||
      siteMetaText.includes(bare) ||
      siteMetaText.includes(ogPath?.replace("/og_image/", "") || "");
  }

  const issues = [];
  if (!titleOk) issues.push("TITLE_MISSING");
  if (!metaOk) issues.push("META_MISSING");
  if (!h1Ok) issues.push("H1_MISSING");
  if (!ogOk) issues.push("OG_FILE_MISSING");
  if (!ogKeyOk) issues.push("OG_KEY_UNREGISTERED");
  if (!schemaOk) issues.push("SCHEMA_MISSING");
  if (!inSitemap && pagePath !== "/login" && pagePath !== "/signup") {
    // login/signup intentionally may be excluded; flag others
    issues.push("SITEMAP_MISSING");
  }
  // docs is noindex — still can be in sitemap or not; don't fail yet

  const status = issues.length === 0 ? "PASS" : "FAIL";
  const entry = {
    priority: r.priority,
    name: r.name,
    path: pagePath,
    status,
    issues,
    title,
    meta: meta.slice(0, 80),
    h1,
    ogFile,
    titleOk,
    metaOk,
    h1Ok,
    ogOk,
    ogKeyOk,
    schemaOk,
    inSitemap,
  };
  results.push(entry);
  if (byPriority[r.priority]) byPriority[r.priority].push(entry);
}

const pass = results.filter((x) => x.status === "PASS").length;
const fail = results.filter((x) => x.status === "FAIL").length;

const summary = {
  total: results.length,
  pass,
  fail,
  byPriority: Object.fromEntries(
    Object.entries(byPriority).map(([k, v]) => [
      k,
      {
        total: v.length,
        pass: v.filter((x) => x.status === "PASS").length,
        fail: v.filter((x) => x.status === "FAIL").length,
      },
    ]),
  ),
  robotsAllowIndexingGate: robotsText.includes("NEXT_PUBLIC_ALLOW_INDEXING"),
  robotsDisallowPrivate: robotsText.includes("/dashboard"),
  siteUrlDefault: siteMetaText.includes("https://www.huntlo.ai"),
};

const failures = results.filter((x) => x.status === "FAIL");

const out = {
  summary,
  failures,
  all: results,
};

fs.writeFileSync(
  path.join(__dirname, "_final_audit_report.json"),
  JSON.stringify(out, null, 2),
);

console.log(JSON.stringify(summary, null, 2));
console.log("\n--- FAILURES ---");
for (const f of failures) {
  console.log(
    `${f.priority} ${f.path} :: ${f.issues.join(", ")}`,
  );
  if (!f.titleOk) console.log(`  expected title: ${f.title}`);
  if (!f.metaOk) console.log(`  expected meta: ${f.meta}...`);
  if (!f.h1Ok) console.log(`  expected H1: ${f.h1}`);
  if (!f.ogOk) console.log(`  missing OG file: ${f.ogFile}`);
}
console.log(`\nWrote scripts/_final_audit_report.json (${fail} failures)`);
process.exit(fail ? 1 : 0);
