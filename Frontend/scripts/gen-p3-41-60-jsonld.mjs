import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(
  fs.readFileSync(path.join(__dirname, "_p3_41_60_full.json"), "utf8"),
);

const NAME_MAP = {
  41: "IN_AI_VOICE_FIELD_SALES_HIRING_JSON_LD",
  42: "IN_AI_VOICE_INSIDE_SALES_HIRING_JSON_LD",
  43: "RECRUITING_WORKFLOW_AUTOMATION_JSON_LD",
  44: "AUTOMATED_CANDIDATE_FOLLOW_UP_JSON_LD",
  45: "GCC_HIRING_PLATFORM_JSON_LD",
  46: "AI_RECRUITING_FOR_GCCS_JSON_LD",
  47: "GCC_TALENT_INTELLIGENCE_JSON_LD",
  48: "GCC_SOURCING_AUTOMATION_JSON_LD",
  49: "HR_FOLLOW_UPS_JSON_LD",
  50: "CONCERN_IDENTIFICATION_JSON_LD",
  51: "INDUSTRIES_JSON_LD",
  52: "RESOURCES_JSON_LD",
  53: "DOCS_JSON_LD",
  54: "CONTACT_JSON_LD",
  55: "HUMAN_AI_HIRING_JSON_LD",
  56: "AUTONOMOUS_RECRUITING_JSON_LD",
  57: "FUTURE_OF_HIRING_INFRASTRUCTURE_JSON_LD",
  58: "CAPABILITIES_AI_CANDIDATE_SOURCING_JSON_LD",
  59: "CAPABILITIES_VIBE_SOURCING_JSON_LD",
  60: "CAPABILITIES_AI_CANDIDATE_MATCHING_JSON_LD",
};

function scriptToObject(script) {
  const json = String(script)
    .replace(/^<script[^>]*>/i, "")
    .replace(/<\/script>$/i, "")
    .trim();
  return JSON.parse(json);
}

function toTsLiteral(value, indent = 0) {
  const pad = "  ".repeat(indent);
  const pad1 = "  ".repeat(indent + 1);
  if (value === null) return "null";
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) {
    if (!value.length) return "[]";
    return (
      "[\n" +
      value.map((v) => pad1 + toTsLiteral(v, indent + 1)).join(",\n") +
      "\n" +
      pad +
      "]"
    );
  }
  if (typeof value === "object") {
    const keys = Object.keys(value);
    if (!keys.length) return "{}";
    return (
      "{\n" +
      keys
        .map((k) => {
          const key = /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(k) ? k : JSON.stringify(k);
          return pad1 + key + ": " + toTsLiteral(value[k], indent + 1);
        })
        .join(",\n") +
      "\n" +
      pad +
      "}"
    );
  }
  return String(value);
}

let out = "/** Exact JSON-LD graphs for P3 pages 41–60 from the Voice AI positioning audit sheet. */\n";
for (const page of data) {
  const name = NAME_MAP[page.n];
  const obj = scriptToObject(page.jsonLd);
  out += `\nexport const ${name} = ${toTsLiteral(obj)} as const;\n`;
}

const outPath = path.join(__dirname, "_generated_p3_41_60_jsonld.ts");
fs.writeFileSync(outPath, out);
console.log("Wrote", outPath);
console.log("Constants:", Object.values(NAME_MAP).join(", "));
