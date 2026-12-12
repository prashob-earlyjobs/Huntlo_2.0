import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const XLSX = require("xlsx");
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const wb = XLSX.readFile(
  path.join(__dirname, "../../Huntlo_Page_Audit_Voice_AI_Positioning.xlsx"),
);
const data = XLSX.utils.sheet_to_json(wb.Sheets["Page Audit"], { defval: null });

function stripScript(s) {
  return String(s || "")
    .replace(/^[\s\S]*?<script[^>]*>/i, "")
    .replace(/<\/script>[\s\S]*$/i, "")
    .trim();
}

const paths = [
  "/us/ai-executive-search-automation",
  "/industries/staffing-recruitment",
  "/in/ai-voice-interview-scheduling",
  "/solutions/executive-search",
];

for (const p of paths) {
  const r = data.find((x) => String(x.URL || "").endsWith(p));
  const raw = stripScript(r["Best Schema (JSON-LD, ready to paste)"]);
  const safe = p.replace(/\//g, "_");
  const out = path.join(__dirname, `_schema${safe}.json`);
  fs.writeFileSync(out, raw);
  try {
    JSON.parse(raw);
    console.log(p, "OK", raw.length);
  } catch (e) {
    console.log(p, "PARSE ERR", e.message);
    console.log(raw.slice(0, 300));
  }
}
