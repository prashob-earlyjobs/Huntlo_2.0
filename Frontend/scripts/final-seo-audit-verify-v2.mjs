/**
 * Final SEO audit v2 — AC (Changes Required) overrides Best Title/Meta when present.
 * Source of truth order:
 *  1. Explicit Title → / Description → / H1 → from column AC
 *  2. Else Best Page Title (P) / Best Meta Description (R)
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

function normalizeWs(s) {
  return String(s || "")
    .replace(/\s+/g, " ")
    .trim();
}

function unquote(s) {
  return String(s || "")
    .trim()
    .replace(/^["“']+|["”']+$/g, "")
    .trim();
}

/** Parse Title →, Description →, H1 → from Changes Required (AC). */
function parseAcOverrides(changes) {
  const text = String(changes || "");
  const out = { title: null, meta: null, h1: null, keepAsIs: false, notes: [] };

  if (/keep as is/i.test(text) && !/Title\s*(?:→|->)/i.test(text)) {
    out.keepAsIs = true;
  }

  // Title → "..."
  const titleM = text.match(
    /Title\s*(?:→|->|=|:)\s*["“]([^"”]+)["”]/i,
  );
  if (titleM) out.title = unquote(titleM[1]);

  // Description → "..."
  const descM = text.match(
    /Description\s*(?:→|->|=|:)\s*["“]([^"”]+)["”]/i,
  );
  if (descM) out.meta = unquote(descM[1]);

  // H1 → "..."
  const h1M = text.match(/H1\s*(?:→|->|=|:)\s*["“]([^"”]+)["”]/i);
  if (h1M) out.h1 = unquote(h1M[1]);

  // Also: Meta, H1, canonical, OG: done
  if (/Meta,\s*H1,\s*canonical,\s*OG:\s*done/i.test(text)) {
    out.notes.push("meta_h1_og_marked_done");
  }

  return out;
}

function extractOgExample(og) {
  if (!og) return null;
  const m = String(og).match(
    /\/og_image\/[A-Za-z0-9_%.\-]+\.(jpg|jpeg|png|webp)/i,
  );
  return m ? decodeURIComponent(m[0]) : null;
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
const corpus = sourceFiles.map((f) => fs.readFileSync(f, "utf8")).join("\n");

const ogFiles = new Set(
  fs.existsSync(ogDir) ? fs.readdirSync(ogDir).map((n) => n.toLowerCase()) : [],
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
const jsonLdLib = fs.readFileSync(path.join(root, "lib", "jsonLd.ts"), "utf8");

/** Dynamic sitemap coverage via collections */
function sitemapCovers(pagePath) {
  if (pagePath === "/" || pagePath === "") return true;
  if (sitemapText.includes(`\${SITE_URL}${pagePath}`)) return true;
  if (sitemapText.includes(`"${pagePath}"`) || sitemapText.includes(`'${pagePath}'`))
    return true;

  const parts = pagePath.split("/").filter(Boolean);
  const slug = parts[parts.length - 1];

  // Capabilities via CAPABILITY_PAGES
  if (parts[0] === "capabilities" && parts.length === 2) {
    return (
      sitemapText.includes("CAPABILITY_PAGES") &&
      corpus.includes(`slug: "${slug}"`)
    );
  }
  // Learn via LEARN_PAGES
  if (parts[0] === "learn" && parts.length === 2) {
    return (
      sitemapText.includes("LEARN_PAGES") && corpus.includes(`slug: "${slug}"`)
    );
  }
  // Tools via TOOL_PAGES
  if (parts[0] === "tools" && parts.length === 2) {
    return (
      sitemapText.includes("TOOL_PAGES") && corpus.includes(`slug: "${slug}"`)
    );
  }
  // Solutions via listSolutionPages / industry solutions
  if (parts[0] === "solutions" && parts.length === 2) {
    return (
      (sitemapText.includes("listSolutionPages") ||
        sitemapText.includes("INDUSTRY_SOLUTION")) &&
      (corpus.includes(`slug: "${slug}"`) || corpus.includes(`"${pagePath}"`))
    );
  }
  // Platform category
  if (parts[0] === "platform" && parts.length === 2) {
    return (
      sitemapText.includes("PLATFORM_CATEGORY") ||
      sitemapText.includes(`\${SITE_URL}${pagePath}`)
    );
  }
  // Top-level category pages that may be in static list
  if (parts.length === 1) {
    return (
      sitemapText.includes(`\${SITE_URL}/${parts[0]}`) ||
      sitemapText.includes(`/${parts[0]}`)
    );
  }
  // US/IN location pages — usually static
  if (parts[0] === "us" || parts[0] === "in") {
    return sitemapText.includes(pagePath) || sitemapText.includes(slug);
  }

  return sitemapText.includes(pagePath) || sitemapText.includes(slug);
}

/**
 * Page-specific OG: must not fall back to only Platform.jpg for that page.
 * Soft check: path slug tokens appear in an og_image filename OR siteMetadata key.
 */
function hasPageSpecificOg(pagePath, ogExample) {
  if (ogExample) {
    const file = path.basename(ogExample).toLowerCase();
    if (ogFiles.has(file)) return { ok: true, file, via: "exact_example" };
  }

  const tokens = pagePath
    .split("/")
    .filter(Boolean)
    .join("-")
    .toLowerCase();
  const slug = pagePath.split("/").filter(Boolean).pop() || "home";

  // Known hub aliases
  const aliases = {
    "/": ["home.jpg"],
    "/capabilities": ["capabilities-hub.jpg", "capabilities.jpg"],
    "/platform": ["platform-hub.jpg", "platform.jpg"],
    "/compare": ["compare.jpg", "compare-hub.jpg"],
    "/pricing": ["pricing-voice.jpg", "pricing.jpg"],
    "/about": ["about-voice.jpg", "about.jpg"],
    "/faqs": ["faqs-voice.jpg", "faqs.jpg"],
    "/demo": ["demo-voice.jpg", "demo.jpg", "Book a Demo.jpg"],
    "/learn": ["learn-hub.jpg", "learn.jpg"],
    "/research": ["research-hub.jpg", "research.jpg"],
    "/tools": ["tools-hub.jpg", "tools.jpg"],
    "/resources": ["resources.jpg"],
    "/contact": ["contact.jpg"],
    "/industries": ["industries.jpg", "industries-hub.jpg"],
    "/signup": ["signup-voice.jpg", "signup.jpg"],
    "/login": ["login-voice.jpg", "login.jpg"],
  };

  if (aliases[pagePath]) {
    for (const a of aliases[pagePath]) {
      if (ogFiles.has(a.toLowerCase())) {
        return { ok: true, file: a, via: "alias" };
      }
    }
  }

  // Fuzzy: any og file containing significant path tokens
  const candidates = [...ogFiles].filter((f) => {
    if (tokens.length >= 8 && f.includes(tokens)) return true;
    if (slug.length >= 6 && f.includes(slug.toLowerCase())) return true;
    // partial: first 3 path segments joined
    const short = pagePath
      .split("/")
      .filter(Boolean)
      .slice(-2)
      .join("-")
      .toLowerCase();
    return short.length >= 8 && f.includes(short);
  });

  if (candidates.length) {
    return { ok: true, file: candidates[0], via: "fuzzy" };
  }

  // Check if page metadata references OG_IMAGES.* and that resolves
  return { ok: false, file: null, via: "none" };
}

function schemaPresent(pagePath, schema) {
  if (!schema || !String(schema).includes("@context")) return null;
  const abs =
    pagePath === "/"
      ? "https://www.huntlo.ai"
      : `https://www.huntlo.ai${pagePath}`;
  const hay = voiceAuditJsonLd + "\n" + jsonLdLib + "\n" + corpus;
  if (hay.includes(`${abs}#`) || hay.includes(`"${abs}"`) || hay.includes(`'${abs}'`))
    return true;
  if (pagePath === "/" && hay.includes("https://www.huntlo.ai/#organization"))
    return true;
  // name from schema
  const nameM = String(schema).match(/"name"\s*:\s*"([^"]+)"/);
  if (nameM && hay.includes(nameM[1])) return true;
  return false;
}

const results = [];

for (const r of rows) {
  const pagePath = pathFromUrl(r.url);
  const ac = parseAcOverrides(r.changes);

  // Expected title/meta: AC wins when present; keepAsIs → accept either P or anything marked done
  let expectedTitle = ac.title || normalizeWs(r.title);
  let expectedMeta = ac.meta || normalizeWs(r.desc);
  let expectedH1 = ac.h1;

  // If AC says keep as is with no title override, use Best Title from P as the target
  // (sheet's recommended final state) unless marked done for meta already.
  if (ac.keepAsIs && !ac.title) {
    expectedTitle = normalizeWs(r.title);
  }

  const titleOk =
    !expectedTitle ||
    corpus.includes(expectedTitle) ||
    (ac.keepAsIs && corpus.includes(normalizeWs(r.title)));

  const metaOk =
    isKeepMeta(expectedMeta) ||
    !expectedMeta ||
    corpus.includes(expectedMeta);

  const h1Ok = !expectedH1 || corpus.includes(expectedH1);

  const ogExample = extractOgExample(r.og);
  const ogCheck = hasPageSpecificOg(pagePath, ogExample);
  const ogOk = ogCheck.ok;

  // OG key registered — soft: file exists is enough if page-specific
  const ogKeyOk = ogOk;

  const schemaRaw = schemaPresent(pagePath, r.schema);
  const schemaOk = schemaRaw !== false;

  const skipSitemap =
    pagePath === "/login" ||
    pagePath === "/signup" ||
    pagePath === "/docs"; // docs is noindex
  const inSitemap = skipSitemap ? true : sitemapCovers(pagePath);

  const issues = [];
  if (!titleOk) issues.push("TITLE_MISSING");
  if (!metaOk) issues.push("META_MISSING");
  if (!h1Ok) issues.push("H1_MISSING");
  if (!ogOk) issues.push("OG_PAGE_SPECIFIC_MISSING");
  if (!schemaOk) issues.push("SCHEMA_MISSING");
  if (!inSitemap) issues.push("SITEMAP_MISSING");

  const entry = {
    priority: r.priority,
    name: r.name,
    path: pagePath,
    status: issues.length ? "FAIL" : "PASS",
    issues,
    expectedTitle,
    expectedMeta: expectedMeta?.slice?.(0, 100) || expectedMeta,
    expectedH1,
    ac,
    ogCheck,
    titleOk,
    metaOk,
    h1Ok,
    ogOk,
    schemaOk,
    inSitemap,
  };
  results.push(entry);
}

const pass = results.filter((x) => x.status === "PASS").length;
const fail = results.filter((x) => x.status === "FAIL").length;
const failures = results.filter((x) => x.status === "FAIL");

const byPriority = {};
for (const p of ["P0", "P1", "P2", "P3"]) {
  const subset = results.filter((x) => x.priority === p);
  byPriority[p] = {
    total: subset.length,
    pass: subset.filter((x) => x.status === "PASS").length,
    fail: subset.filter((x) => x.status === "FAIL").length,
  };
}

const summary = {
  total: results.length,
  pass,
  fail,
  byPriority,
  robotsGate: robotsText.includes("NEXT_PUBLIC_ALLOW_INDEXING"),
  siteUrl: siteMetaText.includes("https://www.huntlo.ai"),
};

fs.writeFileSync(
  path.join(__dirname, "_final_audit_report_v2.json"),
  JSON.stringify({ summary, failures, all: results }, null, 2),
);

console.log(JSON.stringify(summary, null, 2));
console.log("\n--- FAILURES ---");
for (const f of failures) {
  console.log(`${f.priority} ${f.path} :: ${f.issues.join(", ")}`);
  if (!f.titleOk) console.log(`  title: ${f.expectedTitle}`);
  if (!f.metaOk) console.log(`  meta: ${f.expectedMeta}`);
  if (!f.h1Ok) console.log(`  h1: ${f.expectedH1}`);
  if (!f.ogOk) console.log(`  og: ${JSON.stringify(f.ogCheck)}`);
}
process.exit(fail ? 1 : 0);
