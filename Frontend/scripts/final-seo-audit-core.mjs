/**
 * Core compliance: exact Title / Meta / H1 (AC overrides) + schema presence.
 * OG checked separately via dedicated page-specific image wiring (not example filenames).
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
function isKeepMeta(meta) {
  const m = String(meta || "").trim();
  return !m || m.startsWith("(Keep") || /^keep current/i.test(m);
}

const corpus = [
  ...walk(path.join(root, "lib")),
  ...walk(path.join(root, "app")),
  ...walk(path.join(root, "components")),
]
  .map((f) => fs.readFileSync(f, "utf8"))
  .join("\n");
const voiceLd = fs.readFileSync(path.join(root, "lib", "voiceAiAuditJsonLd.ts"), "utf8");

const results = [];
for (const r of rows) {
  const pagePath = pathFromUrl(r.url);
  const ac = parseAc(r.changes);
  const title = ac.title || String(r.title || "").trim();
  const meta = ac.meta || String(r.desc || "").trim();
  const h1 = ac.h1;

  const titleOk = !title || corpus.includes(title);
  const metaOk = isKeepMeta(meta) || corpus.includes(meta);
  const h1Ok = !h1 || corpus.includes(h1);
  const abs =
    pagePath === "/" ? "https://www.huntlo.ai" : `https://www.huntlo.ai${pagePath}`;
  const schemaOk =
    !r.schema ||
    !String(r.schema).includes("@context") ||
    voiceLd.includes(abs) ||
    corpus.includes(abs) ||
    (corpus.includes(`"${pagePath}"`) && /JsonLd|JSON_LD|jsonLd/.test(corpus));

  const issues = [];
  if (!titleOk) issues.push("TITLE");
  if (!metaOk) issues.push("META");
  if (!h1Ok) issues.push("H1");
  if (!schemaOk) issues.push("SCHEMA");

  results.push({
    priority: r.priority,
    path: pagePath,
    status: issues.length ? "FAIL" : "PASS",
    issues,
    title,
    meta: meta.slice(0, 80),
    h1,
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

const summary = { total: results.length, pass, fail, byPriority };
fs.writeFileSync(
  path.join(__dirname, "_final_audit_core.json"),
  JSON.stringify({ summary, failures, all: results }, null, 2),
);
console.log(JSON.stringify(summary, null, 2));
for (const f of failures) {
  console.log(`${f.priority} ${f.path} :: ${f.issues.join(",")}`);
  if (f.issues.includes("TITLE")) console.log("  ", f.title);
  if (f.issues.includes("META")) console.log("  ", f.meta);
  if (f.issues.includes("H1")) console.log("  ", f.h1);
}
process.exit(fail ? 1 : 0);
