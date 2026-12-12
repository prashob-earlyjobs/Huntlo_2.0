/**
 * Final P2 verification: Best Title/Meta with AC overrides for differentiation.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const rows = JSON.parse(
  fs.readFileSync(path.join(__dirname, "p2-full-extract.json"), "utf8"),
);

/** AC overrides when Best Title would duplicate a sibling page. */
const AC_OVERRIDES = {
  51: {
    title: "AI Voice Recruiting for the Staffing Industry | Huntlo",
    meta: "Turn staffing candidate databases into live hiring conversations: AI voice calls source, qualify and follow up for every client requirement.",
  },
  56: {
    title: "AI Candidate Outreach Automation Software | Huntlo",
    meta: "How Huntlo outreach works: personalised multi-touch sequences across AI voice, WhatsApp and email, built from each profile and stopped on reply.",
  },
  34: {
    meta: "AI recruiting software for staffing agencies: sourcing, AI voice screening and follow-ups that run beside your ATS with clean client handoffs.",
  },
};

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".git"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(ts|tsx|js|jsx|mjs)$/.test(e.name)) acc.push(p);
  }
  return acc;
}

const corpus = [...walk(path.join(root, "lib")), ...walk(path.join(root, "app"))]
  .map((f) => fs.readFileSync(f, "utf8"))
  .join("\n");

const report = [];
let pass = 0;
let fail = 0;

for (let i = 0; i < rows.length; i++) {
  const n = i + 1;
  const r = rows[i];
  const override = AC_OVERRIDES[n] || {};
  const title = String(override.title || r.title || "").trim();
  const meta = String(override.meta || r.meta || "").trim();
  const isCanonicalOnly =
    meta.includes("(Keep current") || meta.startsWith("(Keep");
  const titleOk = !title || corpus.includes(title);
  const metaOk = isCanonicalOnly || !meta || corpus.includes(meta);
  const ok = titleOk && metaOk;
  if (ok) pass++;
  else fail++;
  report.push({
    n,
    name: r.name,
    path: String(r.url || "").replace("https://www.huntlo.ai", ""),
    status: ok ? "PASS" : "FAIL",
    titleOk,
    metaOk,
  });
}

// Extra checks
const extras = [];
const signup = fs.readFileSync(path.join(root, "app/signup/layout.tsx"), "utf8");
const login = fs.readFileSync(path.join(root, "app/login/layout.tsx"), "utf8");
extras.push({
  id: "signup-noindex-follow",
  ok: /index:\s*false/.test(signup) && /follow:\s*true/.test(signup),
});
extras.push({
  id: "login-noindex-follow",
  ok: /index:\s*false/.test(login) && /follow:\s*true/.test(login),
});
extras.push({
  id: "login-h1",
  ok: fs
    .readFileSync(path.join(root, "app/login/page.tsx"), "utf8")
    .includes("Log in to Huntlo"),
});
extras.push({
  id: "day1-meta",
  ok: corpus.includes(
    "AI voice reminders collect onboarding documents, confirm reporting time and location, and make sure every new hire is ready on Day 1.",
  ),
});
extras.push({
  id: "solutions-candidate-sourcing-canonical",
  ok: fs
    .readFileSync(path.join(root, "lib/solutions/candidateSourcing.ts"), "utf8")
    .includes('canonical: "https://www.huntlo.ai/platform/ai-sourcing"'),
});
extras.push({
  id: "demo-videoobject",
  ok: fs
    .readFileSync(path.join(root, "app/(marketing)/demo/page.tsx"), "utf8")
    .includes("videoObjectJsonLd"),
});
extras.push({
  id: "learn-voice-guides",
  ok:
    corpus.includes("what-is-voice-ai-recruiting") &&
    corpus.includes("ai-phone-screening-guide") &&
    corpus.includes("voice-ai-hiring-india"),
});

const extraFail = extras.filter((e) => !e.ok);
console.log(`Title/Meta: ${pass}/${rows.length} PASS, ${fail} FAIL`);
console.log(
  `Extras: ${extras.length - extraFail.length}/${extras.length} PASS`,
);
if (fail) {
  for (const r of report.filter((x) => x.status === "FAIL")) {
    console.log(`FAIL #${r.n} ${r.path} title=${r.titleOk} meta=${r.metaOk}`);
  }
}
if (extraFail.length) {
  for (const e of extraFail) console.log(`EXTRA FAIL ${e.id}`);
}
process.exit(fail || extraFail.length ? 1 : 0);
