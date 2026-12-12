/**
 * One-shot helper notes — actual edits are applied via StrReplace in the agent.
 * Kept for verification of export names.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(
  path.join(__dirname, "../lib/voiceAiAuditJsonLd.ts"),
  "utf8",
);
const names = [...src.matchAll(/export const ([A-Z0-9_]+_JSON_LD)/g)].map((m) => m[1]);
const needed = [
  "IN_AI_VOICE_FIELD_SALES_HIRING_JSON_LD",
  "IN_AI_VOICE_INSIDE_SALES_HIRING_JSON_LD",
  "RECRUITING_WORKFLOW_AUTOMATION_JSON_LD",
  "AUTOMATED_CANDIDATE_FOLLOW_UP_JSON_LD",
  "GCC_HIRING_PLATFORM_JSON_LD",
  "AI_RECRUITING_FOR_GCCS_JSON_LD",
  "GCC_TALENT_INTELLIGENCE_JSON_LD",
  "GCC_SOURCING_AUTOMATION_JSON_LD",
  "HR_FOLLOW_UPS_JSON_LD",
  "CONCERN_IDENTIFICATION_JSON_LD",
  "INDUSTRIES_JSON_LD",
  "RESOURCES_JSON_LD",
  "DOCS_JSON_LD",
  "CONTACT_JSON_LD",
  "HUMAN_AI_HIRING_JSON_LD",
  "AUTONOMOUS_RECRUITING_JSON_LD",
  "FUTURE_OF_HIRING_INFRASTRUCTURE_JSON_LD",
  "CAPABILITIES_AI_CANDIDATE_SOURCING_JSON_LD",
  "CAPABILITIES_VIBE_SOURCING_JSON_LD",
  "CAPABILITIES_AI_CANDIDATE_MATCHING_JSON_LD",
];
for (const n of needed) {
  console.log(n, names.includes(n) ? "OK" : "MISSING");
}
