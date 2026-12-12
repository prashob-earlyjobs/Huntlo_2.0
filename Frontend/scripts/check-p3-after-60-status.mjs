import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const text = fs.readFileSync(
  "C:\\Users\\Lenovo\\Downloads\\Huntlo_Page_Audit_Voice_AI_Positioning.csv",
  "utf8"
);

function parseCSV(t) {
  const rows = [];
  let row = [];
  let cell = "";
  let i = 0;
  let q = false;
  while (i < t.length) {
    const c = t[i];
    if (q) {
      if (c === '"') {
        if (t[i + 1] === '"') {
          cell += '"';
          i += 2;
          continue;
        }
        q = false;
        i++;
        continue;
      }
      cell += c;
      i++;
      continue;
    }
    if (c === '"') {
      q = true;
      i++;
      continue;
    }
    if (c === ",") {
      row.push(cell);
      cell = "";
      i++;
      continue;
    }
    if (c === "\n" || c === "\r") {
      if (c === "\r" && t[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      i++;
      continue;
    }
    cell += c;
    i++;
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function readSafe(rel) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) return null;
  return fs.readFileSync(p, "utf8");
}

function findCapabilitySlug(slug) {
  const cap = readSafe("lib/capabilitiesPages.ts") || "";
  const alt = readSafe("lib/capabilityPages.ts") || "";
  return { cap, alt, slug };
}

const rows = parseCSV(text);
const headers = rows[0];
const idx = Object.fromEntries(headers.map((h, i) => [h, i]));
const data = rows.slice(1).filter((r) => r.some((c) => c && c.trim()));
const p3 = data.filter((r) =>
  ((r[idx.Priority] || "").trim().toUpperCase()).includes("P3")
);

const fileMap = {
  61: [
    "lib/capabilitiesPages.ts",
    "lib/capabilityPages.ts",
    "app/(marketing)/capabilities/[slug]/page.tsx",
  ],
  62: [
    "lib/capabilitiesPages.ts",
    "lib/capabilityPages.ts",
    "app/(marketing)/capabilities/[slug]/page.tsx",
  ],
  63: [
    "lib/capabilitiesPages.ts",
    "lib/capabilityPages.ts",
    "app/(marketing)/capabilities/[slug]/page.tsx",
  ],
  64: [
    "lib/capabilitiesPages.ts",
    "lib/capabilityPages.ts",
    "app/(marketing)/capabilities/[slug]/page.tsx",
  ],
  65: [
    "lib/capabilitiesPages.ts",
    "lib/capabilityPages.ts",
    "app/(marketing)/capabilities/[slug]/page.tsx",
  ],
  66: [
    "lib/capabilitiesPages.ts",
    "lib/capabilityPages.ts",
    "app/(marketing)/capabilities/[slug]/page.tsx",
  ],
  67: [
    "lib/capabilitiesPages.ts",
    "lib/capabilityPages.ts",
    "app/(marketing)/capabilities/[slug]/page.tsx",
    "lib/recruitingWorkflowAutomation.ts",
  ],
  68: [
    "app/(marketing)/learn/what-is-ai-hiring-intelligence/page.tsx",
    "lib/learn/whatIsAiHiringIntelligence.ts",
    "lib/learnPages.ts",
  ],
  69: [
    "app/(marketing)/learn/what-is-candidate-intelligence/page.tsx",
    "lib/learn/whatIsCandidateIntelligence.ts",
    "lib/learnPages.ts",
  ],
  70: [
    "app/(marketing)/learn/ai-hiring-orchestration/page.tsx",
    "lib/learn/aiHiringOrchestration.ts",
    "lib/learnPages.ts",
  ],
  71: ["app/(marketing)/tools/page.tsx", "lib/toolsPages.ts", "lib/marketingPages.ts"],
  72: [
    "app/(marketing)/tools/cost-per-hire-calculator/page.tsx",
    "lib/tools/costPerHireCalculator.ts",
    "lib/toolsPages.ts",
  ],
  73: [
    "app/(marketing)/tools/recruitment-automation-roi-calculator/page.tsx",
    "lib/tools/recruitmentAutomationRoiCalculator.ts",
    "lib/toolsPages.ts",
  ],
  74: [
    "app/(v2)/solutions/rpo/page.tsx",
    "app/(marketing)/solutions/rpo/page.tsx",
    "lib/solutions/rpo.ts",
    "lib/solutionPages.ts",
  ],
  75: [
    "app/(v2)/solutions/executive-search/page.tsx",
    "lib/solutions/executiveSearch.ts",
    "lib/solutionPages.ts",
  ],
  76: [
    "app/(v2)/solutions/it-staffing/page.tsx",
    "lib/solutions/itStaffing.ts",
    "lib/solutionPages.ts",
  ],
  77: [
    "app/(v2)/solutions/healthcare-recruitment/page.tsx",
    "lib/solutions/healthcareRecruitment.ts",
    "lib/solutionPages.ts",
  ],
  78: [
    "app/(v2)/solutions/manufacturing-recruitment/page.tsx",
    "lib/solutions/manufacturingRecruitment.ts",
    "lib/solutionPages.ts",
  ],
  79: [
    "app/(v2)/solutions/bpo-recruitment/page.tsx",
    "lib/solutions/bpoRecruitment.ts",
    "lib/solutionPages.ts",
  ],
  80: [
    "app/(v2)/solutions/campus-recruitment/page.tsx",
    "lib/solutions/campusRecruitment.ts",
    "lib/solutionPages.ts",
  ],
  81: [
    "app/(v2)/solutions/recruitment-firms/page.tsx",
    "lib/solutions/recruitmentFirms.ts",
    "lib/solutionPages.ts",
  ],
  82: [
    "app/(v2)/solutions/startups/page.tsx",
    "lib/solutions/startups.ts",
    "lib/solutionPages.ts",
  ],
};

const slugHints = {
  61: "ai-candidate-engagement",
  62: "ai-interview-scheduling",
  63: "ai-recruitment-assessments",
  64: "ai-recruitment-crm",
  65: "ai-talent-pool-management",
  66: "ai-recruitment-analytics",
  67: "recruitment-workflow-automation",
};

for (let n = 61; n <= 82; n++) {
  const r = p3[n - 1];
  const bestTitle = r[idx["Best Page Title"]] || "";
  const bestMeta = r[idx["Best Meta Description"]] || "";
  const action = (r[idx["Recommended Action"]] || "").trim();
  const schemaRec = r[idx["Recommended Schema Types"]] || "";
  const notes = r[idx["Positioning & Content Notes"]] || "";
  const url = r[idx.URL] || "";
  console.log(`\n======== #${n} ${r[idx["Page Name"]]} ========`);
  console.log("Action:", action);
  console.log("URL:", url);
  console.log("Best Title:", bestTitle);
  console.log("Best Meta:", bestMeta);
  console.log("Schema Rec:", schemaRec);
  console.log("Notes:", notes.slice(0, 300));

  const files = fileMap[n] || [];
  let all = "";
  for (const f of files) {
    const content = readSafe(f);
    if (!content) {
      console.log(`MISSING FILE: ${f}`);
      continue;
    }
    console.log(`FOUND: ${f} (${content.length} chars)`);
    all += "\n" + content;
  }

  // Also search slug in capability libs
  const slug = slugHints[n];
  if (slug) {
    for (const f of [
      "lib/capabilitiesPages.ts",
      "lib/capabilityPages.ts",
      "lib/capabilityFeaturePages.ts",
    ]) {
      const c = readSafe(f);
      if (c && c.includes(slug)) {
        console.log(`SLUG HIT in ${f}`);
        all += "\n" + c;
      }
    }
  }

  const titleHit =
    bestTitle && all.includes(bestTitle.replace(" | Huntlo", "").slice(0, 40));
  const metaHit = bestMeta && all.includes(bestMeta.slice(0, 50));
  const hasJsonLd =
    /JsonLd|jsonLd|application\/ld\+json|voiceProductGraphJsonLd|voiceServiceGraphJsonLd|collectionPageGraphJsonLd|articleGraphJsonLd|webApplication/i.test(
      all
    );
  const hasCanonical = /canonical/i.test(all);
  const hasAuthor = /author|Person|reviewedBy/i.test(all);
  const hasVoice = /voice|AI call|call connect/i.test(all);

  console.log("CHECKS:", {
    titleLikely: !!titleHit,
    metaLikely: !!metaHit,
    hasJsonLd,
    hasCanonical,
    hasAuthor,
    hasVoice,
    pureOk: action === "OK",
    needsWork: action !== "OK",
  });
}
