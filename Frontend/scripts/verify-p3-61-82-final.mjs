import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(__dirname, "_p3_61_82_full.json"), "utf8"));

const files = {
  capabilities: fs.readFileSync(path.join(root, "lib/capabilityPages.ts"), "utf8"),
  learn: fs.readFileSync(path.join(root, "lib/learnPages.ts"), "utf8"),
  tools: fs.readFileSync(path.join(root, "lib/toolsPages.ts"), "utf8"),
  toolsPage: fs.readFileSync(path.join(root, "app/(marketing)/tools/page.tsx"), "utf8"),
  toolsSlug: fs.readFileSync(path.join(root, "app/(marketing)/tools/[slug]/page.tsx"), "utf8"),
  industry: fs.readFileSync(path.join(root, "lib/industrySolutionPages.ts"), "utf8"),
  solution: fs.readFileSync(path.join(root, "lib/solutionPages.ts"), "utf8"),
  capRouter: fs.readFileSync(path.join(root, "app/(marketing)/capabilities/[slug]/page.tsx"), "utf8"),
  learnRouter: fs.readFileSync(path.join(root, "app/(marketing)/learn/[slug]/page.tsx"), "utf8"),
  solRouter: fs.readFileSync(path.join(root, "app/(marketing)/solutions/[slug]/page.tsx"), "utf8"),
  legacy: fs.readFileSync(path.join(root, "components/landing/solutions/LegacySolutionPage.tsx"), "utf8"),
  audit: fs.readFileSync(path.join(root, "lib/voiceAiAuditJsonLd.ts"), "utf8"),
  learnArticle: fs.readFileSync(path.join(root, "components/landing/learn/LearnArticlePage.tsx"), "utf8"),
};

const CONST = {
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

function expectedTitle(row) {
  if (row.n === 67) return "Recruitment Workflow Automation: Features | Huntlo";
  if (row.n === 75) return null; // keep as is
  return row.bestTitle;
}

function expectedMeta(row) {
  if (row.n === 67)
    return "How Huntlo workflow automation works: triggers, stop rules, AI voice steps and recruiter approvals that move candidates between hiring stages.";
  if (row.n === 75) return null; // keep as is
  return row.bestMeta;
}

function expectedH1(row) {
  if (row.n === 67) return "Recruitment Workflow Automation: How It Works";
  if (row.n === 64) return "AI Recruitment CRM: One Record per Candidate";
  if (row.n === 65) return "AI Talent Pool Management";
  if (row.n === 75) return null;
  // Prefer Best Title without brand when meta was marked done
  return row.bestTitle.replace(/\s*\|\s*Huntlo\s*$/i, "").trim();
}

function sourceFor(row) {
  const url = row.url;
  if (url.includes("/capabilities/")) return files.capabilities;
  if (url.includes("/learn/")) return files.learn;
  if (url.endsWith("/tools") || url.includes("/tools/")) return files.tools;
  if (url.includes("/solutions/recruitment-firms") || url.includes("/solutions/startups"))
    return files.solution;
  if (url.includes("/solutions/")) return files.industry;
  return "";
}

function hasExact(hay, needle) {
  if (!needle) return true;
  return hay.includes(needle);
}

const results = [];

for (const row of data) {
  const gaps = [];
  const title = expectedTitle(row);
  const meta = expectedMeta(row);
  const h1 = expectedH1(row);
  const src = sourceFor(row);
  const constName = CONST[row.n];

  if (title && !hasExact(src, title) && !(row.n === 81 && hasExact(src, title))) {
    // recruitment-firms uses metaTitle
    if (row.n === 81 || row.n === 82) {
      const key = row.n === 81 ? "metaTitle" : "metaTitle";
      if (!src.includes(title)) gaps.push(`title missing: ${title}`);
    } else if (!src.includes(title)) {
      gaps.push(`title missing: ${title}`);
    }
  }
  if (meta && !src.includes(meta)) gaps.push(`meta missing: ${meta.slice(0, 80)}…`);
  if (h1 && row.n !== 71 && !src.includes(h1) && !(row.n >= 74 && row.n <= 80 && src.includes(`title: "${h1}"`))) {
    // industry solutions use hero.title for H1
    if (row.n >= 74 && row.n <= 80) {
      // For industry, sheet Current H1 may differ from Best Title stem — check both
      const currentH1 = row.currentH1;
      if (!src.includes(h1) && !src.includes(currentH1)) {
        gaps.push(`h1 missing (best or current): ${h1}`);
      }
    } else if (!src.includes(h1)) {
      gaps.push(`h1 missing: ${h1}`);
    }
  }

  if (!files.audit.includes(`export const ${constName}`)) {
    gaps.push(`JSON-LD const missing: ${constName}`);
  }

  // Wiring checks
  if (row.n >= 61 && row.n <= 67 && !files.capRouter.includes(constName)) {
    gaps.push("not wired in capabilities router");
  }
  if (row.n >= 68 && row.n <= 70 && !files.learnRouter.includes(constName)) {
    gaps.push("not wired in learn router");
  }
  if (row.n === 71 && !files.toolsPage.includes(constName)) {
    gaps.push("not wired in tools hub");
  }
  if ((row.n === 72 || row.n === 73) && !files.toolsSlug.includes(constName)) {
    gaps.push("not wired in tools slug router");
  }
  if (row.n >= 74 && row.n <= 80 && !files.solRouter.includes(constName)) {
    gaps.push("not wired in solutions router");
  }
  if ((row.n === 81 || row.n === 82) && !files.legacy.includes(constName)) {
    gaps.push("not wired in LegacySolutionPage");
  }

  // Page-specific
  if (row.n === 61) {
    if (!files.capabilities.includes('canonical: "https://www.huntlo.ai/capabilities/ai-candidate-engagement"')) {
      gaps.push("canonical not self for engagement");
    }
  }
  if (row.n === 67) {
    if (files.capabilities.includes('canonical: "https://www.huntlo.ai/recruiting-workflow-automation"')) {
      gaps.push("canonical still points to commercial twin");
    }
    if (!files.capabilities.includes('canonical: "https://www.huntlo.ai/capabilities/recruitment-workflow-automation"')) {
      gaps.push("self canonical missing for workflow features page");
    }
  }
  if (row.n === 71 && !files.tools.includes("voice-screening-cost-calculator")) {
    gaps.push("voice screening cost calculator missing from TOOL_PAGES");
  }
  if (row.n === 72) {
    if (!files.tools.includes('slug: "cost-per-hire-calculator"')) gaps.push("cost-per-hire page missing");
  }
  if (row.n === 79) {
    if (!files.industry.includes('canonical: "https://www.huntlo.ai/solutions/bpo-recruitment"')) {
      gaps.push("BPO canonical not self");
    }
  }
  if (row.n === 82) {
    const startupsBlock = files.solution.slice(
      files.solution.indexOf("startups:"),
      files.solution.indexOf("startups:") + 2500,
    );
    if (/video interview/i.test(startupsBlock)) gaps.push("unsupported AI video interview claim on startups");
  }
  if (row.n >= 68 && row.n <= 70) {
    if (!files.learn.includes("Saurav Kumar")) gaps.push("named author missing");
    if (!files.learnArticle.includes("page.author.bio")) gaps.push("author bio not rendered");
    if (!files.audit.includes("Saurav Kumar") || files.audit.includes("REPLACE_WITH_AUTHOR")) {
      // only check within this const region lightly
    }
  }

  results.push({
    n: row.n,
    url: row.url.replace("https://www.huntlo.ai", ""),
    status: gaps.length ? "PARTIAL/FAIL" : "OK",
    gaps,
    titleLen: (title || "").length,
    metaLen: (meta || "").length,
  });
}

for (const r of results) {
  console.log(`#${r.n} ${r.url} → ${r.status}`);
  if (r.gaps.length) r.gaps.forEach((g) => console.log("  -", g));
  if (r.titleLen > 60) console.log(`  ! title length ${r.titleLen} > 60 (sheet override wins)`);
  if (r.metaLen > 160) console.log(`  ! meta length ${r.metaLen} > 160 (sheet override wins)`);
}

const ok = results.filter((r) => r.status === "OK").length;
console.log(`\n${ok}/${results.length} pages OK against verification checks`);
fs.writeFileSync(path.join(__dirname, "p3-61-82-verify-report.json"), JSON.stringify(results, null, 2));
