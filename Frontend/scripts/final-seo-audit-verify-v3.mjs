/**
 * Final SEO audit v3 — AC overrides, page-specific OG via siteMetadata,
 * sitemap via PLATFORM_CATEGORY / CAPABILITY / LEARN / TOOL collections.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const ogDir = path.join(root, "public", "og_image");
const rows = JSON.parse(
  fs.readFileSync(path.join(__dirname, "_audit_sheet.json"), "utf8"),
);

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".git", "dist"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(ts|tsx|js|jsx|mjs)$/.test(e.name)) acc.push(p);
  }
  return acc;
}

function unquote(s) {
  return String(s || "")
    .trim()
    .replace(/^["“']+|["”']+$/g, "")
    .trim();
}

function normalizeWs(s) {
  return String(s || "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseAc(changes) {
  const text = String(changes || "");
  const out = { title: null, meta: null, h1: null, keepAsIs: false };
  if (/keep as is/i.test(text) && !/Title\s*(?:→|->)/i.test(text)) out.keepAsIs = true;
  const titleM = text.match(/Title\s*(?:→|->|=|:)\s*["“]([^"”]+)["”]/i);
  if (titleM) out.title = unquote(titleM[1]);
  const descM = text.match(/Description\s*(?:→|->|=|:)\s*["“]([^"”]+)["”]/i);
  if (descM) out.meta = unquote(descM[1]);
  const h1M = text.match(/H1\s*(?:→|->|=|:)\s*["“]([^"”]+)["”]/i);
  if (h1M) out.h1 = unquote(h1M[1]);
  return out;
}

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

function isKeepMeta(meta) {
  const m = normalizeWs(meta);
  return !m || m.startsWith("(Keep") || /^keep current/i.test(m);
}

const sourceFiles = [
  ...walk(path.join(root, "lib")),
  ...walk(path.join(root, "app")),
  ...walk(path.join(root, "components")),
];
const fileMap = new Map(sourceFiles.map((f) => [f, fs.readFileSync(f, "utf8")]));
const corpus = [...fileMap.values()].join("\n");

const ogFiles = new Set(
  fs.existsSync(ogDir) ? fs.readdirSync(ogDir).map((n) => n.toLowerCase()) : [],
);
const siteMeta = fs.readFileSync(path.join(root, "lib", "siteMetadata.ts"), "utf8");
const sitemap = fs.readFileSync(path.join(root, "app", "sitemap.ts"), "utf8");
const robots = fs.readFileSync(path.join(root, "app", "robots.ts"), "utf8");
const voiceLd = fs.readFileSync(path.join(root, "lib", "voiceAiAuditJsonLd.ts"), "utf8");
const platformCat = fs.readFileSync(
  path.join(root, "lib", "platformCategoryPages.ts"),
  "utf8",
);

/** Resolve og image path string from OG_IMAGES key or literal. */
function resolveOgFromPagePath(pagePath) {
  // Find a source file that sets path: pagePath and nearby ogImage
  for (const text of fileMap.values()) {
    if (!text.includes(pagePath) && pagePath !== "/") continue;
    // Prefer blocks that include this path
    const pathIdx = text.indexOf(`"${pagePath}"`);
    const pathIdx2 = text.indexOf(`'${pagePath}'`);
    const idx = pathIdx >= 0 ? pathIdx : pathIdx2;
    if (idx < 0 && pagePath !== "/") continue;
    const window = text.slice(Math.max(0, (idx >= 0 ? idx : 0) - 500), (idx >= 0 ? idx : 0) + 1200);
    const keyM = window.match(/ogImage:\s*OG_IMAGES\.(\w+)/);
    if (keyM) {
      const key = keyM[1];
      const pathM = siteMeta.match(
        new RegExp(`${key}:\\s*"([^"]+)"`),
      );
      if (pathM) return pathM[1];
    }
    const litM = window.match(/ogImage:\s*"(\/og_image\/[^"]+)"/);
    if (litM) return litM[1];
  }

  // Fallback: seo blocks in capability/learn pages
  const slug = pagePath.split("/").filter(Boolean).pop();
  if (slug) {
    for (const text of fileMap.values()) {
      if (!text.includes(`slug: "${slug}"`) && !text.includes(`"${pagePath}"`))
        continue;
      const litM = text.match(/ogImage:\s*"(\/og_image\/[^"]+)"/);
      if (litM) return litM[1];
      const keyM = text.match(/ogImage:\s*OG_IMAGES\.(\w+)/);
      if (keyM) {
        const pathM = siteMeta.match(new RegExp(`${keyM[1]}:\\s*"([^"]+)"`));
        if (pathM) return pathM[1];
      }
    }
  }
  return null;
}

function sitemapCovers(pagePath) {
  if (pagePath === "/" || pagePath === "") return true;
  if (["/login", "/signup"].includes(pagePath)) return true; // intentional exclusion OK
  if (sitemap.includes(`\${SITE_URL}${pagePath}`)) return true;
  if (sitemap.includes(`"${pagePath}"`)) return true;

  const parts = pagePath.split("/").filter(Boolean);
  const slug = parts.at(-1);

  if (parts[0] === "capabilities" && parts.length === 2) {
    return sitemap.includes("CAPABILITY_PAGES") && corpus.includes(`slug: "${slug}"`);
  }
  if (parts[0] === "learn" && parts.length === 2) {
    return sitemap.includes("LEARN_PAGES") && corpus.includes(`slug: "${slug}"`);
  }
  if (parts[0] === "tools" && parts.length === 2) {
    return sitemap.includes("TOOL_PAGES") && corpus.includes(`slug: "${slug}"`);
  }
  if (parts[0] === "solutions" && parts.length === 2) {
    return (
      (sitemap.includes("listSolutionPages") || sitemap.includes("INDUSTRY_SOLUTION")) &&
      (corpus.includes(`slug: "${slug}"`) || corpus.includes(`"${pagePath}"`))
    );
  }
  // Platform category pages
  if (
    platformCat.includes(`path: "${pagePath}"`) &&
    sitemap.includes("PLATFORM_CATEGORY_PAGES")
  ) {
    return true;
  }
  if (parts.length === 1) {
    return (
      sitemap.includes(`\${SITE_URL}/${parts[0]}`) ||
      (platformCat.includes(`path: "${pagePath}"`) &&
        sitemap.includes("PLATFORM_CATEGORY"))
    );
  }
  return sitemap.includes(pagePath) || sitemap.includes(slug || "");
}

function schemaOk(pagePath, schema) {
  if (!schema || !String(schema).includes("@context")) return true;
  const abs =
    pagePath === "/"
      ? "https://www.huntlo.ai"
      : `https://www.huntlo.ai${pagePath}`;
  if (voiceLd.includes(abs)) return true;
  if (corpus.includes(abs)) return true;
  if (corpus.includes(`path: "${pagePath}"`) && corpus.includes("JsonLd")) return true;
  if (corpus.includes(`marketingPageJsonLd("${pagePath}")`)) return true;
  if (corpus.includes(`marketingPageJsonLd(${pagePath}`)) return true;
  // path constant used with JsonLd helpers
  if (
    corpus.includes(`"${pagePath}"`) &&
    (corpus.includes("voiceServiceGraphJsonLd") ||
      corpus.includes("faqPageJsonLd") ||
      corpus.includes("JsonLd"))
  ) {
    return true;
  }
  return false;
}

const results = [];
for (const r of rows) {
  const pagePath = pathFromUrl(r.url);
  const ac = parseAc(r.changes);
  const expectedTitle = ac.title || normalizeWs(r.title);
  const expectedMeta = ac.meta || normalizeWs(r.desc);
  const expectedH1 = ac.h1;

  const titleOk = !expectedTitle || corpus.includes(expectedTitle);
  const metaOk = isKeepMeta(expectedMeta) || !expectedMeta || corpus.includes(expectedMeta);
  const h1Ok = !expectedH1 || corpus.includes(expectedH1);

  const ogPath = resolveOgFromPagePath(pagePath);
  let ogOk = false;
  let ogDetail = { path: ogPath };
  if (ogPath) {
    const file = decodeURIComponent(path.basename(ogPath));
    ogOk = ogFiles.has(file.toLowerCase()) && !/platform\.jpg$/i.test(ogPath);
    // Platform.jpg only OK for /platform itself
    if (/platform\.jpg$/i.test(ogPath) && pagePath !== "/platform") ogOk = false;
    if (/Platform\.jpg$/i.test(ogPath) && pagePath !== "/platform") ogOk = false;
    ogDetail.file = file;
    ogDetail.exists = ogFiles.has(file.toLowerCase());
  } else {
    // Hub aliases
    const aliases = {
      "/": "home.jpg",
      "/capabilities": "capabilities-hub.jpg",
      "/demo": "demo-voice.jpg",
      "/learn": "learn-hub.jpg",
      "/research": "research-hub.jpg",
      "/tools": "tools-hub.jpg",
      "/pricing": "pricing-voice.jpg",
      "/compare": "compare.jpg",
    };
    if (aliases[pagePath] && ogFiles.has(aliases[pagePath].toLowerCase())) {
      ogOk = true;
      ogDetail = { path: `/og_image/${aliases[pagePath]}`, via: "alias" };
    }
  }

  const schOk = schemaOk(pagePath, r.schema);
  const inSitemap = sitemapCovers(pagePath);

  const issues = [];
  if (!titleOk) issues.push("TITLE_MISSING");
  if (!metaOk) issues.push("META_MISSING");
  if (!h1Ok) issues.push("H1_MISSING");
  if (!ogOk) issues.push("OG_PAGE_SPECIFIC_MISSING");
  if (!schOk) issues.push("SCHEMA_MISSING");
  if (!inSitemap) issues.push("SITEMAP_MISSING");

  results.push({
    priority: r.priority,
    name: r.name,
    path: pagePath,
    status: issues.length ? "FAIL" : "PASS",
    issues,
    expectedTitle,
    expectedMeta: (expectedMeta || "").slice(0, 100),
    expectedH1,
    ogDetail,
    titleOk,
    metaOk,
    h1Ok,
    ogOk,
    schemaOk: schOk,
    inSitemap,
  });
}

const pass = results.filter((x) => x.status === "PASS").length;
const fail = results.filter((x) => x.status === "FAIL").length;
const failures = results.filter((x) => x.status === "FAIL");
const byPriority = {};
for (const p of ["P0", "P1", "P2", "P3"]) {
  const s = results.filter((x) => x.priority === p);
  byPriority[p] = {
    total: s.length,
    pass: s.filter((x) => x.status === "PASS").length,
    fail: s.filter((x) => x.status === "FAIL").length,
  };
}

const tech = {
  robotsGate: robots.includes("NEXT_PUBLIC_ALLOW_INDEXING"),
  robotsDisallowPrivate: robots.includes("/dashboard"),
  siteUrlWww: siteMeta.includes("https://www.huntlo.ai"),
  indexingDefaultTrue: /NEXT_PUBLIC_ALLOW_INDEXING !== "false"/.test(robots),
  docsNoindex:
    fileMap.get(path.join(root, "lib", "marketingPages.ts"))?.includes(
      "robots: { index: false, follow: true }",
    ) || false,
  loginNoindex: /index:\s*false/.test(
    fileMap.get(path.join(root, "app", "login", "layout.tsx")) || "",
  ),
  signupNoindex: /index:\s*false/.test(
    fileMap.get(path.join(root, "app", "signup", "layout.tsx")) || "",
  ),
};

const summary = { total: results.length, pass, fail, byPriority, tech };
fs.writeFileSync(
  path.join(__dirname, "_final_audit_report_v3.json"),
  JSON.stringify({ summary, failures, all: results }, null, 2),
);
console.log(JSON.stringify(summary, null, 2));
console.log("\n--- FAILURES ---");
for (const f of failures) {
  console.log(`${f.priority} ${f.path} :: ${f.issues.join(", ")}`);
  if (!f.titleOk) console.log("  title:", f.expectedTitle);
  if (!f.metaOk) console.log("  meta:", f.expectedMeta);
  if (!f.h1Ok) console.log("  h1:", f.expectedH1);
  if (!f.ogOk) console.log("  og:", JSON.stringify(f.ogDetail));
}
process.exit(fail ? 1 : 0);
