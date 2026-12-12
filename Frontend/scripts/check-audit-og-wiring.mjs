/**
 * For each audit URL, determine whether a page-specific OG image is wired
 * (not generic Platform.jpg), and whether the file exists on disk.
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

function pathFromUrl(url) {
  const u = new URL(url);
  let p = u.pathname || "/";
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p === "" ? "/" : p;
}

const siteMeta = fs.readFileSync(path.join(root, "lib", "siteMetadata.ts"), "utf8");
const ogFiles = new Set(
  fs.readdirSync(path.join(root, "public", "og_image")).map((n) => n.toLowerCase()),
);

function resolveKey(key) {
  const m = siteMeta.match(new RegExp(`${key}:\\s*"([^"]+)"`));
  return m ? m[1] : null;
}

// Known explicit wiring maps
const learnPages = fs.readFileSync(path.join(root, "lib", "learnPages.ts"), "utf8");
const LEARN_MAP = {};
for (const m of learnPages.matchAll(
  /"([a-z0-9-]+)":\s*OG_IMAGES\.(\w+)/g,
)) {
  LEARN_MAP[m[1]] = resolveKey(m[2]);
}

const solutionsPage = fs.readFileSync(
  path.join(root, "app/(marketing)/solutions/[slug]/page.tsx"),
  "utf8",
);
const SOL_OG = {};
for (const m of solutionsPage.matchAll(
  /"([a-z0-9-]+)":\s*OG_IMAGES\.(\w+)/g,
)) {
  SOL_OG[m[1]] = resolveKey(m[2]);
}

const capPages = fs.readFileSync(path.join(root, "lib", "capabilityPages.ts"), "utf8");
const toolsPages = fs.readFileSync(path.join(root, "lib", "toolsPages.ts"), "utf8");
const platformCat = fs.readFileSync(
  path.join(root, "lib", "platformCategoryPages.ts"),
  "utf8",
);

const files = [
  ...walk(path.join(root, "lib")),
  ...walk(path.join(root, "app")),
];

function findDedicatedMetadata(pagePath) {
  // Dedicated *Metadata() files that include the path
  for (const f of files) {
    const t = fs.readFileSync(f, "utf8");
    if (!t.includes(`"${pagePath}"`) && !t.includes(`'${pagePath}'`)) continue;
    if (!/Metadata\s*\(/.test(t) && !/buildPageMetadata/.test(t)) continue;
    const keys = [...t.matchAll(/ogImage:\s*OG_IMAGES\.(\w+)/g)].map((m) => m[1]);
    const lits = [...t.matchAll(/ogImage:\s*"(\/og_image\/[^"]+)"/g)].map((m) => m[1]);
    for (const k of keys) {
      const p = resolveKey(k);
      if (p) return { path: p, via: `${path.relative(root, f)} OG_IMAGES.${k}` };
    }
    for (const p of lits) return { path: p, via: `${path.relative(root, f)} literal` };
  }
  return null;
}

const genericFails = [];
const missingFiles = [];
const ok = [];

for (const r of rows) {
  const pagePath = pathFromUrl(r.url);
  let ogPath = null;
  let via = null;

  const parts = pagePath.split("/").filter(Boolean);
  const slug = parts.at(-1);

  if (parts[0] === "learn" && parts.length === 2 && LEARN_MAP[slug]) {
    ogPath = LEARN_MAP[slug];
    via = "LEARN_PAGE_OG_IMAGES";
  } else if (parts[0] === "solutions" && parts.length === 2 && SOL_OG[slug]) {
    ogPath = SOL_OG[slug];
    via = "INDUSTRY_OG_BY_SLUG";
  } else if (parts[0] === "capabilities" && parts.length === 2) {
    const idx = capPages.indexOf(`slug: "${slug}"`);
    if (idx >= 0) {
      const win = capPages.slice(idx, idx + 1500);
      const lit = win.match(/ogImage:\s*"(\/og_image\/[^"]+)"/);
      const key = win.match(/ogImage:\s*OG_IMAGES\.(\w+)/);
      if (lit) {
        ogPath = lit[1];
        via = "capabilityPages seo";
      } else if (key) {
        ogPath = resolveKey(key[1]);
        via = "capabilityPages OG_IMAGES";
      }
    }
  } else if (parts[0] === "tools" && parts.length === 2) {
    const idx = toolsPages.indexOf(`slug: "${slug}"`);
    if (idx >= 0) {
      const win = toolsPages.slice(idx, idx + 1500);
      const key = win.match(/ogImage:\s*OG_IMAGES\.(\w+)/);
      const lit = win.match(/ogImage:\s*"(\/og_image\/[^"]+)"/);
      if (key) {
        ogPath = resolveKey(key[1]);
        via = "toolsPages";
      } else if (lit) {
        ogPath = lit[1];
        via = "toolsPages lit";
      }
    }
  } else if (platformCat.includes(`path: "${pagePath}"`)) {
    const idx = platformCat.indexOf(`path: "${pagePath}"`);
    const win = platformCat.slice(idx, idx + 1200);
    const key = win.match(/ogImage:\s*OG_IMAGES\.(\w+)/);
    const lit = win.match(/ogImage:\s*"(\/og_image\/[^"]+)"/);
    if (key) {
      ogPath = resolveKey(key[1]);
      via = "platformCategory";
    } else if (lit) {
      ogPath = lit[1];
      via = "platformCategory lit";
    }
  }

  if (!ogPath) {
    const found = findDedicatedMetadata(pagePath);
    if (found) {
      ogPath = found.path;
      via = found.via;
    }
  }

  // Hub aliases
  const hubs = {
    "/": "/og_image/home.jpg",
    "/capabilities": "/og_image/capabilities-hub.jpg",
    "/platform": "/og_image/platform-hub.jpg",
    "/compare": "/og_image/compare.jpg",
    "/pricing": "/og_image/pricing-voice.jpg",
    "/demo": "/og_image/demo-voice.jpg",
    "/learn": "/og_image/learn-hub.jpg",
    "/research": "/og_image/research-hub.jpg",
    "/tools": "/og_image/tools-hub.jpg",
    "/industries": "/og_image/industries.jpg",
    "/resources": "/og_image/resources.jpg",
    "/contact": "/og_image/contact.jpg",
    "/about": "/og_image/about-voice.jpg",
    "/faqs": "/og_image/faqs-voice.jpg",
    "/login": "/og_image/login-voice.jpg",
    "/signup": "/og_image/signup-voice.jpg",
  };
  if (!ogPath && hubs[pagePath]) {
    ogPath = hubs[pagePath];
    via = "hub-alias";
  }

  const isGeneric =
    !ogPath || /^\/og_image\/Platform\.jpg$/i.test(ogPath);
  const file = ogPath ? decodeURIComponent(path.basename(ogPath)) : null;
  const exists = file ? ogFiles.has(file.toLowerCase()) : false;

  if (isGeneric && pagePath !== "/platform") {
    genericFails.push({ path: pagePath, priority: r.priority, ogPath, via });
  } else if (!exists) {
    missingFiles.push({ path: pagePath, priority: r.priority, ogPath, via, file });
  } else {
    ok.push({ path: pagePath, ogPath, via });
  }
}

console.log(
  JSON.stringify(
    {
      total: rows.length,
      pageSpecificOk: ok.length,
      genericPlatformFallback: genericFails.length,
      missingOgFile: missingFiles.length,
      genericFails,
      missingFiles,
    },
    null,
    2,
  ),
);
