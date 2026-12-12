import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const data = JSON.parse(
  fs.readFileSync(path.join(__dirname, "_p3_41_60_full.json"), "utf8"),
);

const fileMap = {
  41: [
    "lib/aiVoiceFieldSalesHiring/index.ts",
    "app/(marketing)/in/ai-voice-field-sales-hiring/page.tsx",
  ],
  42: [
    "lib/aiVoiceInsideSalesHiring.ts",
    "app/(marketing)/in/ai-voice-inside-sales-hiring/page.tsx",
  ],
  43: [
    "lib/recruitingWorkflowAutomation.ts",
    "app/(marketing)/recruiting-workflow-automation/page.tsx",
    "lib/capabilityPages.ts",
  ],
  44: [
    "lib/automatedCandidateFollowUp.ts",
    "app/(marketing)/automated-candidate-follow-up/page.tsx",
    "components/landing/automated-candidate-follow-up/AutomatedCandidateFollowUpHero.tsx",
  ],
  45: [
    "lib/gccHiringPlatform.ts",
    "app/(marketing)/gcc-hiring-platform/page.tsx",
    "components/landing/gcc-hiring-platform/GccHiringPlatformHero.tsx",
  ],
  46: [
    "lib/aiRecruitingForGccs.ts",
    "app/(marketing)/ai-recruiting-for-gccs/page.tsx",
    "components/landing/ai-recruiting-for-gccs/AiRecruitingForGccsHero.tsx",
  ],
  47: [
    "lib/gccTalentIntelligence.ts",
    "app/(marketing)/gcc-talent-intelligence/page.tsx",
  ],
  48: [
    "lib/gccSourcingAutomation.ts",
    "app/(marketing)/gcc-sourcing-automation/page.tsx",
  ],
  49: [
    "lib/solutions/hrFollowUps.ts",
    "app/(v2)/solutions/hr-follow-ups/page.tsx",
  ],
  50: [
    "lib/solutions/concernIdentification.ts",
    "app/(v2)/solutions/concern-identification/page.tsx",
  ],
  51: ["lib/industries/industriesOverview.ts", "app/(v2)/industries/page.tsx"],
  52: ["lib/resources/resourcesHub.ts", "app/(v2)/resources/page.tsx"],
  53: [
    "lib/marketingPages.ts",
    "app/(marketing)/docs/page.tsx",
    "lib/siteMetadata.ts",
  ],
  54: [
    "lib/marketingPages.ts",
    "app/(marketing)/contact/page.tsx",
    "lib/siteMetadata.ts",
  ],
  55: [
    "lib/platformCategoryPages.ts",
    "app/(marketing)/human-ai-hiring/page.tsx",
    "components/landing/platform-category/PlatformCategoryJsonLd.tsx",
  ],
  56: [
    "lib/platformCategoryPages.ts",
    "app/(marketing)/autonomous-recruiting/page.tsx",
    "components/landing/platform-category/PlatformCategoryJsonLd.tsx",
  ],
  57: [
    "lib/platformCategoryPages.ts",
    "app/(marketing)/future-of-hiring-infrastructure/page.tsx",
    "components/landing/platform-category/PlatformCategoryJsonLd.tsx",
    "lib/voiceAiAuditJsonLd.ts",
  ],
  58: [
    "lib/capabilityPages.ts",
    "app/(marketing)/capabilities/[slug]/page.tsx",
  ],
  59: [
    "lib/capabilityPages.ts",
    "app/(marketing)/capabilities/[slug]/page.tsx",
  ],
  60: [
    "lib/capabilityPages.ts",
    "app/(marketing)/capabilities/[slug]/page.tsx",
  ],
};

const AUDIT_CONST = {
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

function extractAcH1(ac) {
  const m = String(ac || "").match(/H1\s*→\s*"([^"]+)"/);
  return m ? m[1] : null;
}
function extractAcDesc(ac) {
  const m = String(ac || "").match(/Description\s*→\s*"([^"]+)"/);
  return m ? m[1] : null;
}
function extractOgPath(og) {
  const m = String(og || "").match(/\/og_image\/[a-z0-9\-]+\.jpg/i);
  return m ? m[0] : null;
}

function readAll(files) {
  let all = "";
  for (const f of files) {
    const p = path.join(root, f);
    if (!fs.existsSync(p)) continue;
    all += fs.readFileSync(p, "utf8") + "\n";
  }
  return all;
}

const auditFile = fs.readFileSync(
  path.join(root, "lib/voiceAiAuditJsonLd.ts"),
  "utf8",
);

let failed = 0;
const report = [];

for (const page of data) {
  const files = fileMap[page.n] || [];
  const all = readAll(files);
  const h1Ac = extractAcH1(page.changesRequired);
  const descAc = extractAcDesc(page.changesRequired);
  const ogPath = extractOgPath(page.ogImage);
  const gaps = [];

  const expectedMeta = descAc || page.bestMeta;
  if (!all.includes(page.bestTitle) && page.n !== 53 && page.n !== 54) {
    // docs/contact titles may be without | Huntlo and checked separately
    if (!all.includes(page.bestTitle.replace(/\s*\|\s*Huntlo\s*$/, ""))) {
      gaps.push(`title missing: ${page.bestTitle}`);
    }
  }
  if (page.n === 53 || page.n === 54) {
    if (!all.includes(page.bestTitle)) gaps.push(`title missing: ${page.bestTitle}`);
  } else if (!all.includes(page.bestTitle)) {
    gaps.push(`title missing: ${page.bestTitle}`);
  }

  if (!all.includes(expectedMeta)) {
    gaps.push(`meta missing: ${expectedMeta.slice(0, 70)}…`);
  }
  // Also flag if R meta differs from AC and R is still required by instructions
  if (descAc && page.bestMeta !== descAc && !all.includes(page.bestMeta)) {
    gaps.push(`NOTE: R meta not present (AC meta applied): ${page.bestMeta.slice(0, 50)}…`);
  }

  if (h1Ac && !all.includes(h1Ac)) gaps.push(`H1 AC missing: ${h1Ac}`);

  const constName = AUDIT_CONST[page.n];
  if (!auditFile.includes(`export const ${constName}`)) {
    gaps.push(`audit const missing in voiceAiAuditJsonLd: ${constName}`);
  }
  if (!all.includes(constName) && !all.includes("voiceAiAuditJsonLd")) {
    gaps.push(`page not wired to ${constName}`);
  } else if (!all.includes(constName)) {
    // PlatformCategoryJsonLd imports by name — check that file
    const pc = readAll([
      "components/landing/platform-category/PlatformCategoryJsonLd.tsx",
      "app/(marketing)/capabilities/[slug]/page.tsx",
    ]);
    if (!pc.includes(constName) && !all.includes(constName)) {
      gaps.push(`page not wired to ${constName}`);
    }
  }

  if (ogPath) {
    const ogAbs = path.join(root, "public" + ogPath);
    if (!fs.existsSync(ogAbs)) gaps.push(`OG file missing: ${ogPath}`);
  }

  // Page-specific checks
  if (page.n === 42 && !all.toLowerCase().includes("telecaller")) {
    gaps.push("telecaller intent missing");
  }
  if (page.n === 43 && !all.includes('canonical: "https://www.huntlo.ai/recruiting-workflow-automation"')) {
    gaps.push("capabilities twin canonical missing");
  }
  if (page.n === 44 && !all.includes('canonical: "https://www.huntlo.ai/follow-up-automation"')) {
    gaps.push("canonical to /follow-up-automation missing");
  }
  if (page.n === 50 && !/humans review every flagged concern/i.test(all)) {
    gaps.push("responsible-AI humans-review note missing");
  }
  if (page.n === 54 && !all.includes("CONTACT_JSON_LD")) {
    gaps.push("CONTACT_JSON_LD not wired");
  }
  if (page.n === 56 && !all.includes("canonical: `https://www.huntlo.ai${page.path}`")) {
    gaps.push("explicit self-canonical pattern missing");
  }
  if (page.n === 57) {
    if (!auditFile.includes("Saurav Kumar")) gaps.push("Article author not replaced");
    if (!auditFile.includes('datePublished: "2026-11-13"')) gaps.push("datePublished missing");
    if (!auditFile.includes('dateModified: "2026-11-13"')) gaps.push("dateModified missing");
  }
  if (page.n === 59 && !all.includes('canonical: "https://www.huntlo.ai/vibe-sourcing"')) {
    gaps.push("vibe-sourcing canonical missing");
  }

  // Title/meta length checks against sheet limits
  if (page.bestTitle.length > 60) gaps.push(`title length ${page.bestTitle.length} > 60`);
  const metaLen = expectedMeta.length;
  if (metaLen > 160) gaps.push(`meta length ${metaLen} > 160`);

  if (gaps.length) {
    failed++;
    report.push({ n: page.n, url: page.url, status: "PARTIAL/FAIL", gaps });
    console.log(`FAIL #${page.n} ${page.url.replace("https://www.huntlo.ai", "")}`);
    for (const g of gaps) console.log(`  - ${g}`);
  } else {
    report.push({ n: page.n, url: page.url, status: "OK", gaps: [] });
    console.log(`OK   #${page.n} ${page.url.replace("https://www.huntlo.ai", "")}`);
  }
}

// Validate JSON-LD objects parse
let jsonLdOk = 0;
let jsonLdFail = 0;
for (const page of data) {
  try {
    const json = String(page.jsonLd)
      .replace(/^<script[^>]*>/i, "")
      .replace(/<\/script>$/i, "")
      .trim();
    const obj = JSON.parse(json);
    if (!obj["@context"] || !obj["@graph"]) throw new Error("missing context/graph");
    jsonLdOk++;
  } catch (e) {
    jsonLdFail++;
    console.log(`JSON-LD parse fail #${page.n}: ${e.message}`);
  }
}
console.log(`\nJSON-LD sheet objects parse: ${jsonLdOk}/20 ok, ${jsonLdFail} fail`);
console.log(failed ? `\n${failed} page(s) have gaps` : "\nAll 20 pages verified");
process.exit(failed ? 1 : 0);
