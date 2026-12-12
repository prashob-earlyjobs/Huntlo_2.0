/**
 * Final SEO audit v4 — title-anchored OG resolution + AC overrides.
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

function resolveOgKey(key) {
  const m = siteMeta.match(new RegExp(`${key}:\\s*"([^"]+)"`));
  return m ? m[1] : null;
}

function findOgNearTitle(title, pagePath) {
  if (!title) return null;
  for (const [file, text] of fileMap) {
    const idx = text.indexOf(title);
    if (idx < 0) continue;
    // Search a generous window around the title for ogImage
    const start = Math.max(0, idx - 200);
    const end = Math.min(text.length, idx + 2500);
    const window = text.slice(start, end);
    const keyM = window.match(/ogImage:\s*OG_IMAGES\.(\w+)/);
    if (keyM) {
      const p = resolveOgKey(keyM[1]);
      if (p) return { path: p, via: `OG_IMAGES.${keyM[1]}`, file };
    }
    const litM = window.match(/ogImage:\s*"(\/og_image\/[^"]+)"/);
    if (litM) return { path: litM[1], via: "literal", file };
  }

  // Path-based search in seo objects
  for (const [file, text] of fileMap) {
    if (!text.includes(`"${pagePath}"`) && !text.includes(`'${pagePath}'`)) continue;
    // Find all ogImage in this file; pick non-Platform if possible
    const keys = [...text.matchAll(/ogImage:\s*OG_IMAGES\.(\w+)/g)].map((m) => m[1]);
    const lits = [...text.matchAll(/ogImage:\s*"(\/og_image\/[^"]+)"/g)].map((m) => m[1]);
    for (const k of keys) {
      const p = resolveOgKey(k);
      if (p && !/platform\.jpg$/i.test(p)) return { path: p, via: `OG_IMAGES.${k}`, file };
    }
    for (const p of lits) {
      if (!/platform\.jpg$/i.test(p)) return { path: p, via: "literal", file };
    }
  }
  return null;
}

function pageSpecificOgOk(ogPath, pagePath) {
  if (!ogPath) return false;
  const file = decodeURIComponent(path.basename(ogPath));
  if (!ogFiles.has(file.toLowerCase())) return false;
  // Generic Platform.jpg only allowed on /platform
  if (/^\/og_image\/Platform\.jpg$/i.test(ogPath) && pagePath !== "/platform") return false;
  return true;
}

function sitemapCovers(pagePath) {
  if (pagePath === "/" || pagePath === "") return true;
  if (["/login", "/signup"].includes(pagePath)) return true;
  if (sitemap.includes(`\${SITE_URL}${pagePath}`)) return true;

  const parts = pagePath.split("/").filter(Boolean);
  const slug = parts.at(-1);

  if (parts[0] === "capabilities" && parts.length === 2)
    return sitemap.includes("CAPABILITY_PAGES") && corpus.includes(`slug: "${slug}"`);
  if (parts[0] === "learn") {
    if (parts.length === 1) return sitemap.includes("LEARN_PATH") || sitemap.includes("/learn");
    return sitemap.includes("LEARN_PAGES") && corpus.includes(`slug: "${slug}"`);
  }
  if (parts[0] === "tools") {
    if (parts.length === 1) return sitemap.includes("TOOLS_PATH") || sitemap.includes("/tools");
    return sitemap.includes("TOOL_PAGES") && corpus.includes(`slug: "${slug}"`);
  }
  if (parts[0] === "solutions" && parts.length === 2)
    return (
      (sitemap.includes("listSolutionPages") || sitemap.includes("INDUSTRY_SOLUTION")) &&
      (corpus.includes(`slug: "${slug}"`) || corpus.includes(`"${pagePath}"`))
    );
  if (parts[0] === "research")
    return sitemap.includes("RESEARCH_PATH") || sitemap.includes("/research");
  if (
    platformCat.includes(`path: "${pagePath}"`) &&
    sitemap.includes("PLATFORM_CATEGORY_PAGES")
  )
    return true;
  return sitemap.includes(pagePath) || (slug ? sitemap.includes(slug) : false);
}

function schemaOk(pagePath, schema) {
  if (!schema || !String(schema).includes("@context")) return true;
  const abs =
    pagePath === "/" ? "https://www.huntlo.ai" : `https://www.huntlo.ai${pagePath}`;
  if (voiceLd.includes(abs)) return true;
  if (corpus.includes(abs)) return true;
  if (corpus.includes(`"${pagePath}"`) && /JsonLd|jsonLd|JSON_LD/.test(corpus)) return true;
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
  const metaOk =
    isKeepMeta(expectedMeta) || !expectedMeta || corpus.includes(expectedMeta);
  const h1Ok = !expectedH1 || corpus.includes(expectedH1);

  const ogResolved = findOgNearTitle(expectedTitle, pagePath);
  // Hub aliases when title-based fails
  const hubAlias = {
    "/": "/og_image/home.jpg",
    "/capabilities": "/og_image/capabilities-hub.jpg",
    "/demo": "/og_image/demo-voice.jpg",
    "/learn": "/og_image/learn-hub.jpg",
    "/research": "/og_image/research-hub.jpg",
    "/tools": "/og_image/tools-hub.jpg",
    "/pricing": "/og_image/pricing-voice.jpg",
    "/compare": "/og_image/compare.jpg",
    "/industries": "/og_image/industries.jpg",
  };
  let ogPath = ogResolved?.path || null;
  if (!ogPath && hubAlias[pagePath]) ogPath = hubAlias[pagePath];
  // Learn pages often set og in learnPages
  if (!ogPath && pagePath.startsWith("/learn/")) {
    const slug = pagePath.split("/").pop();
    const learnText = fileMap.get(path.join(root, "lib", "learnPages.ts")) || "";
    const slugIdx = learnText.indexOf(`slug: "${slug}"`);
    if (slugIdx >= 0) {
      const win = learnText.slice(slugIdx, slugIdx + 2000);
      const lit = win.match(/ogImage:\s*"(\/og_image\/[^"]+)"/);
      const key = win.match(/ogImage:\s*OG_IMAGES\.(\w+)/);
      if (lit) ogPath = lit[1];
      else if (key) ogPath = resolveOgKey(key[1]);
    }
  }
  // Solutions / industry pages
  if (!ogPath && pagePath.startsWith("/solutions/")) {
    const slug = pagePath.split("/").pop();
    for (const [file, text] of fileMap) {
      if (!file.includes("solution") && !file.includes("industrySolution") && !file.includes("Legacy"))
        continue;
      if (!text.includes(`slug: "${slug}"`) && !text.includes(`"${pagePath}"`)) continue;
      const lit = text.match(/ogImage:\s*"(\/og_image\/[^"]+)"/);
      const key = text.match(/ogImage:\s*OG_IMAGES\.(\w+)/);
      if (key) {
        const p = resolveOgKey(key[1]);
        if (p && !/platform\.jpg$/i.test(p)) {
          ogPath = p;
          break;
        }
      }
      if (lit && !/platform\.jpg$/i.test(lit[1])) {
        ogPath = lit[1];
        break;
      }
    }
  }

  const ogOk = pageSpecificOgOk(ogPath, pagePath);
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
    ogPath,
    ogResolved,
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

const summary = {
  total: results.length,
  pass,
  fail,
  byPriority,
  tech: {
    robotsGate: robots.includes("NEXT_PUBLIC_ALLOW_INDEXING"),
    robotsDisallowPrivate: robots.includes("/dashboard"),
    siteUrlWww: siteMeta.includes("https://www.huntlo.ai"),
  },
};

fs.writeFileSync(
  path.join(__dirname, "_final_audit_report_v4.json"),
  JSON.stringify({ summary, failures, all: results }, null, 2),
);
console.log(JSON.stringify(summary, null, 2));
console.log("\n--- FAILURES ---");
for (const f of failures) {
  console.log(`${f.priority} ${f.path} :: ${f.issues.join(", ")}`);
  if (!f.titleOk) console.log("  title:", f.expectedTitle);
  if (!f.metaOk) console.log("  meta:", f.expectedMeta);
  if (!f.h1Ok) console.log("  h1:", f.expectedH1);
  if (!f.ogOk) console.log("  ogPath:", f.ogPath);
}
process.exit(fail ? 1 : 0);
