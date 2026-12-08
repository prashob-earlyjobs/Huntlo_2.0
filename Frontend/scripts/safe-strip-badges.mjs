import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "components", "landing");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : p.endsWith(".tsx") ? [p] : [];
  });
}

const badgeSpan =
  /\s*<span className="rounded-full border border-\[#d7e3f4\] bg-\[#f0f5ff\][^>]*>\s*\n?\s*Illustrative(?: UI)?\s*\n?\s*<\/span>/g;

const headerBadge =
  /\s*<span className="text-\[0\.6rem\] font-semibold text-\[#8a93a8\]">Not a live call<\/span>/g;

const emptyFooter =
  /\s*<div className="border-t border-\[#e8eef7\] px-5 py-3">\s*<\/div>\s*/g;

const illustrativeEngagement =
  /This is an illustrative engagement framework rather than a claim of\s+complete Huntlo functionality\.\s*/gi;

const verifiedPublication =
  /The\s+availability of particular channels or automated coordination\s+features must be verified before publication\./g;

const verifiedAdvertise =
  / Support for specific Indian languages\s+must be verified before it is advertised\./g;

for (const file of walk(root)) {
  let src = fs.readFileSync(file, "utf8");
  const next = src
    .replace(badgeSpan, "")
    .replace(headerBadge, "")
    .replace(emptyFooter, "\n")
    .replace(illustrativeEngagement, "")
    .replace(verifiedPublication, "")
    .replace(verifiedAdvertise, "");
  if (next !== src) fs.writeFileSync(file, next);
}

console.log("Safe badge strip complete");