/**
 * Strips common illustrative / not-real disclaimer patterns from marketing landing files.
 * Usage: node scripts/strip-illustrative-copy.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const targets = [
  path.join(root, "components", "landing"),
  path.join(root, "lib"),
];

const skipDirs = new Set(["node_modules", ".next", "dashboard"]);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(tsx|ts)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const badgePatterns = [
  /\n\s*<span className="rounded-full[^>]*>\s*\n\s*Illustrative\s*\n\s*<\/span>/g,
  /\n\s*<span className="rounded-full[^>]*>\s*Illustrative\s*<\/span>/g,
  /\n\s*<span className="[^"]*rounded-full[^"]*"[^>]*>\s*\n\s*Not a recording\s*\n\s*<\/span>/g,
  /\n\s*<span className="[^"]*rounded-full[^"]*"[^>]*>\s*Not a recording\s*<\/span>/g,
];

const textReplacements = [
  [/Illustrative conversation/g, "Conversation"],
  [/Illustrative Conversation/g, "Conversation"],
  [/Illustrative transcript/g, "Transcript"],
  [/Illustrative Transcript/g, "Transcript"],
  [/Illustrative call transcript/g, "Call transcript"],
  [/Illustrative reactivation call transcript/g, "Reactivation call transcript"],
  [/Illustrative candidate call/g, "Candidate call"],
  [/Illustrative categories — product capabilities must be verified/g, "Categories"],
  [/Sample reminder call/g, "Reminder call"],
  [/ — silent simulation/g, ""],
  [/Limitations and product truth/g, "Governance and controls"],
  [/Example \(illustrative\):/g, "Example:"],
];

const paragraphRemovals = [
  /\n\s*<p[^>]*>\s*This workflow is illustrative[\s\S]*?<\/p>/gi,
  /\n\s*<p[^>]*>\s*This is an illustrative[\s\S]*?<\/p>/gi,
  /\n\s*<p[^>]*>\s*Illustrative transcript\.[\s\S]*?<\/p>/gi,
  /\n\s*<p[^>]*>\s*Illustrative call transcript[\s\S]*?<\/p>/gi,
  /\n\s*<p className="mt-5 text-base leading-relaxed text-\[#434654\] md:text-lg">\s*This workflow is illustrative[\s\S]*?<\/p>/gi,
];

let changedFiles = 0;
let totalEdits = 0;

for (const dir of targets) {
  for (const file of walk(dir)) {
    // Skip admin/mock heavy libs for safety except agent content
    if (/[\\/](mock-|mock_)/.test(file)) continue;
    if (/[\\/]legalPages\.ts$/.test(file)) continue;

    let src = fs.readFileSync(file, "utf8");
    if (!/illustrative|Illustrative|silent simulation|Not a recording|Limitations and product truth|fictional data|not a product screen|not a documented case/i.test(src)) {
      continue;
    }

    const before = src;

    for (const re of badgePatterns) src = src.replace(re, "");
    for (const [re, to] of textReplacements) src = src.replace(re, to);
    for (const re of paragraphRemovals) src = src.replace(re, "");

    // Remove standalone ILLUSTRATIVE_* string constants that are pure disclaimers
    src = src.replace(
      /export const ILLUSTRATIVE_[A-Z0-9_]+\s*=\s*\n?\s*"[^"]*illustrative[^"]*";\n*/gi,
      "",
    );

    // Clean empty disclaimer strings left as Framework... already handled elsewhere
    src = src.replace(
      /disclaimer:\s*"Framework for discussion, not a product screen\."/g,
      'disclaimer: ""',
    );
    src = src.replace(
      /disclaimer:\s*"Illustrative example of the Huntlo workspace; names and figures are not customer data\."/g,
      'disclaimer: ""',
    );

    if (src !== before) {
      fs.writeFileSync(file, src);
      changedFiles += 1;
      totalEdits += 1;
      console.log("updated", path.relative(root, file));
    }
  }
}

console.log(`\nChanged ${changedFiles} files (${totalEdits} write ops).`);
