import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const rows = JSON.parse(
  fs.readFileSync(path.join(__dirname, "p2-full-extract.json"), "utf8"),
);

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".next" || e.name === ".git") {
      continue;
    }
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(ts|tsx|js|jsx|mjs)$/.test(e.name)) acc.push(p);
  }
  return acc;
}

const files = [...walk(path.join(root, "lib")), ...walk(path.join(root, "app"))];
const corpus = files.map((f) => fs.readFileSync(f, "utf8")).join("\n");

const gaps = [];
let pass = 0;
for (let i = 0; i < rows.length; i++) {
  const r = rows[i];
  const title = String(r.title || "").trim();
  const meta = String(r.meta || "").trim();
  const isCanonicalOnly =
    meta.includes("(Keep current") || meta.startsWith("(Keep");
  const titleOk = !title || corpus.includes(title);
  const metaOk = isCanonicalOnly || !meta || corpus.includes(meta);
  if (titleOk && metaOk) pass++;
  else {
    gaps.push({
      n: i + 1,
      name: r.name,
      path: String(r.url || "").replace("https://www.huntlo.ai", ""),
      titleOk,
      metaOk,
      title,
      meta,
      changes: r.changes,
    });
  }
}

console.log(`PASS ${pass}/${rows.length} | GAPS ${gaps.length}`);
for (const g of gaps) {
  console.log(`\n#${g.n} ${g.name} ${g.path}`);
  console.log(`  titleOk=${g.titleOk} metaOk=${g.metaOk}`);
  if (!g.titleOk) console.log(`  TITLE: ${g.title}`);
  if (!g.metaOk) console.log(`  META: ${g.meta}`);
}
process.exit(gaps.length ? 1 : 0);
