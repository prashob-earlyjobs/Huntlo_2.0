import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(
  fs.readFileSync(path.join(__dirname, "_p3_61_82_full.json"), "utf8"),
);

const NAME_MAP = {
  61: "CAPABILITIES_AI_CANDIDATE_ENGAGEMENT_JSON_LD",
  62: "CAPABILITIES_AI_INTERVIEW_SCHEDULING_JSON_LD",
  63: "CAPABILITIES_AI_RECRUITMENT_ASSESSMENTS_JSON_LD",
  64: "CAPABILITIES_AI_RECRUITMENT_CRM_JSON_LD",
  65: "CAPABILITIES_AI_TALENT_POOL_MANAGEMENT_JSON_LD",
  66: "CAPABILITIES_AI_RECRUITMENT_ANALYTICS_JSON_LD",
  67: "CAPABILITIES_RECRUITMENT_WORKFLOW_AUTOMATION_JSON_LD",
  68: "LEARN_WHAT_IS_AI_HIRING_INTELLIGENCE_JSON_LD",
  69: "LEARN_WHAT_IS_CANDIDATE_INTELLIGENCE_JSON_LD",
  70: "LEARN_AI_HIRING_ORCHESTRATION_JSON_LD",
  71: "TOOLS_HUB_JSON_LD",
  72: "TOOLS_COST_PER_HIRE_CALCULATOR_JSON_LD",
  73: "TOOLS_RECRUITMENT_AUTOMATION_ROI_CALCULATOR_JSON_LD",
  74: "SOLUTIONS_RPO_JSON_LD",
  75: "SOLUTIONS_EXECUTIVE_SEARCH_JSON_LD",
  76: "SOLUTIONS_IT_STAFFING_JSON_LD",
  77: "SOLUTIONS_HEALTHCARE_RECRUITMENT_JSON_LD",
  78: "SOLUTIONS_MANUFACTURING_RECRUITMENT_JSON_LD",
  79: "SOLUTIONS_BPO_RECRUITMENT_JSON_LD",
  80: "SOLUTIONS_CAMPUS_RECRUITMENT_JSON_LD",
  81: "SOLUTIONS_RECRUITMENT_FIRMS_JSON_LD",
  82: "SOLUTIONS_STARTUPS_JSON_LD",
};

function scriptToObject(script) {
  let json = String(script)
    .replace(/^\uFEFF/, "")
    .replace(/^<script[^>]*>/i, "")
    .replace(/<\/script>\s*$/i, "")
    .trim();
  // Some cells wrap with leftover tags mid-string
  json = json.replace(/<\/?script[^>]*>/gi, "").trim();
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

function walkReplace(obj, fn) {
  if (Array.isArray(obj)) return obj.map((v) => walkReplace(v, fn));
  if (obj && typeof obj === "object") {
    const out = {};
    for (const [k, v] of Object.entries(obj)) out[k] = walkReplace(v, fn);
    return out;
  }
  if (typeof obj === "string") return fn(obj);
  return obj;
}

const TOOL_ITEMS = [
  {
    name: "Cost Per Hire Calculator",
    url: "https://www.huntlo.ai/tools/cost-per-hire-calculator",
  },
  {
    name: "Recruitment Automation ROI Calculator",
    url: "https://www.huntlo.ai/tools/recruitment-automation-roi-calculator",
  },
  {
    name: "Voice Screening Cost Calculator",
    url: "https://www.huntlo.ai/tools/voice-screening-cost-calculator",
  },
];

let out =
  "/** Exact JSON-LD graphs for P3 pages 61–82 from the Voice AI positioning audit sheet. */\n";

for (const page of data) {
  const name = NAME_MAP[page.n];
  let obj;
  try {
    obj = scriptToObject(page.jsonLd);
  } catch (err) {
    console.error("Failed page", page.n, page.url);
    console.error(String(page.jsonLd).slice(0, 200));
    throw err;
  }

  obj = walkReplace(obj, (s) => (s === "REPLACE_WITH_AUTHOR" ? "Saurav Kumar" : s));

  if (page.n === 71) {
    const itemList = obj["@graph"].find((n) => n["@type"] === "ItemList");
    if (itemList) {
      itemList.itemListElement = TOOL_ITEMS.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t.name,
        url: t.url,
      }));
    }
  }

  // AC exact replacements override duplicate title/description for #67
  if (page.n === 67) {
    const newName = "Recruitment Workflow Automation: Features";
    const newDesc =
      "How Huntlo workflow automation works: triggers, stop rules, AI voice steps and recruiter approvals that move candidates between hiring stages.";
    for (const node of obj["@graph"]) {
      if (node["@type"] === "WebPage" || node["@type"] === "SoftwareApplication") {
        node.name = newName;
        node.description = newDesc;
      }
      if (node["@type"] === "BreadcrumbList") {
        const last = node.itemListElement?.[node.itemListElement.length - 1];
        if (last) last.name = newName;
      }
    }
  }

  out += `\nexport const ${name} = ${toTsLiteral(obj)} as const;\n`;
}

const outPath = path.join(__dirname, "_generated_p3_61_82_jsonld.ts");
fs.writeFileSync(outPath, out);
console.log("Wrote", outPath);
console.log("Constants:", Object.values(NAME_MAP).join(", "));
