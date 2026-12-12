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

const rows = parseCSV(text);
const headers = rows[0];
const idx = Object.fromEntries(headers.map((h, i) => [h, i]));
const data = rows.slice(1).filter((r) => r.some((c) => c && c.trim()));
const p3 = data.filter((r) =>
  ((r[idx.Priority] || "").trim().toUpperCase()).includes("P3")
);

const fileMap = {
  43: [
    "app/(marketing)/recruiting-workflow-automation/page.tsx",
    "lib/recruitingWorkflowAutomation.ts",
  ],
  44: [
    "app/(marketing)/automated-candidate-follow-up/page.tsx",
    "lib/automatedCandidateFollowUp.ts",
  ],
  45: [
    "app/(marketing)/gcc-hiring-platform/page.tsx",
    "lib/gccHiringPlatform.ts",
  ],
  46: [
    "app/(marketing)/ai-recruiting-for-gccs/page.tsx",
    "lib/aiRecruitingForGccs.ts",
  ],
  47: [
    "app/(marketing)/gcc-talent-intelligence/page.tsx",
    "lib/gccTalentIntelligence.ts",
  ],
  50: [
    "app/(v2)/solutions/concern-identification/page.tsx",
    "lib/solutions/concernIdentification.ts",
  ],
  51: ["app/(v2)/industries/page.tsx", "lib/industries/industriesOverview.ts"],
  52: ["app/(v2)/resources/page.tsx", "lib/resources/resourcesHub.ts"],
  53: ["app/(marketing)/docs/page.tsx"],
  54: ["app/(marketing)/contact/page.tsx"],
  55: ["app/(marketing)/human-ai-hiring/page.tsx", "lib/humanAiHiring.ts"],
  56: [
    "app/(marketing)/autonomous-recruiting/page.tsx",
    "lib/autonomousRecruiting.ts",
  ],
  57: [
    "app/(marketing)/future-of-hiring-infrastructure/page.tsx",
    "lib/futureOfHiringInfrastructure.ts",
  ],
  58: [
    "app/(marketing)/capabilities/[slug]/page.tsx",
    "lib/capabilitiesPages.ts",
  ],
  59: [
    "app/(marketing)/capabilities/[slug]/page.tsx",
    "lib/capabilitiesPages.ts",
    "app/(marketing)/vibe-sourcing/page.tsx",
  ],
};

const need = [43, 44, 45, 46, 47, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59];

for (const n of need) {
  const r = p3[n - 1];
  const bestTitle = r[idx["Best Page Title"]] || "";
  const bestMeta = r[idx["Best Meta Description"]] || "";
  const action = (r[idx["Recommended Action"]] || "").trim();
  const schemaRec = r[idx["Recommended Schema Types"]] || "";
  const notes = r[idx["Positioning & Content Notes"]] || "";
  console.log(`\n======== #${n} ${r[idx["Page Name"]]} ========`);
  console.log("Action:", action);
  console.log("Best Title:", bestTitle);
  console.log("Best Meta:", bestMeta);
  console.log("Schema Rec:", schemaRec);
  console.log("Notes:", notes.slice(0, 250));

  const files = fileMap[n] || [];
  let all = "";
  for (const f of files) {
    const content = readSafe(f);
    if (!content) {
      console.log(`MISSING FILE: ${f}`);
      continue;
    }
    all += content + "\n";
    const titleHit = content.includes(bestTitle.replace(/\s*\|\s*Huntlo\s*$/, "").slice(0, 40));
    console.log(`FILE: ${f} (${content.length} chars)`);
  }

  const titleOk = all.includes(bestTitle) || all.includes(bestTitle.replace(" | Huntlo", ""));
  const metaSnippet = bestMeta.slice(0, 60);
  const metaOk = all.includes(metaSnippet);
  const hasJsonLd =
    /jsonLd|JsonLd|application\/ld\+json|voiceProductGraphJsonLd|voiceServiceGraphJsonLd|articleJsonLd|contactPageJsonLd|faqPageJsonLd/i.test(
      all
    );
  const hasCanonical = /canonical|alternates/i.test(all);

  console.log("STATUS title match:", titleOk);
  console.log("STATUS meta snippet:", metaOk, metaSnippet);
  console.log("STATUS jsonLd present:", hasJsonLd);
  console.log("STATUS canonical mention:", hasCanonical);
}
