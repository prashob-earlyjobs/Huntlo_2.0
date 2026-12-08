/**
 * Safely remove only Illustrative / Not a recording badge spans from landing heroes.
 * Does not remove parent wrappers.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const landing = path.join(root, "components", "landing");

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.tsx$/.test(entry.name)) out.push(full);
  }
  return out;
}

const badgeRe =
  /\n?[ \t]*<span\b[^>]*>\s*(?:Illustrative|Not a recording)\s*<\/span>/g;

let n = 0;
for (const file of walk(landing)) {
  const before = fs.readFileSync(file, "utf8");
  if (!/Illustrative|Not a recording/.test(before)) continue;
  const after = before.replace(badgeRe, "");
  if (after !== before) {
    fs.writeFileSync(file, after);
    n += 1;
    console.log("updated", path.relative(root, file));
  }
}
console.log(`Changed ${n} files`);
