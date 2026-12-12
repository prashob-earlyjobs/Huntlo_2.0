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
  ],
  45: ["lib/gccHiringPlatform.ts", "app/(marketing)/gcc-hiring-platform/page.tsx"],
  46: ["lib/aiRecruitingForGccs.ts", "app/(marketing)/ai-recruiting-for-gccs/page.tsx"],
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
  53: ["lib/marketingPages.ts", "app/(marketing)/docs/page.tsx"],
  54: ["lib/marketingPages.ts", "app/(marketing)/contact/page.tsx"],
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
  ],
  58: ["lib/capabilityPages.ts", "app/(marketing)/capabilities/[slug]/page.tsx"],
  59: ["lib/capabilityPages.ts", "app/(marketing)/capabilities/[slug]/page.tsx"],
  60: ["lib/capabilityPages.ts", "app/(marketing)/capabilities/[slug]/page.tsx"],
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

for (const page of data) {
  const files = fileMap[page.n] || [];
  let all = "";
  for (const f of files) {
    const p = path.join(root, f);
    if (fs.existsSync(p)) all += fs.readFileSync(p, "utf8") + "\n";
  }
  const h1Ac = extractAcH1(page.changesRequired);
  const descAc = extractAcDesc(page.changesRequired);
  const ogPath = extractOgPath(page.ogImage);
  const ogFileOk = ogPath
    ? fs.existsSync(path.join(root, "public" + ogPath))
    : null;

  // For multi-entry files, check path-local presence via nearby snippets
  const titleOk = all.includes(page.bestTitle);
  const metaROk = all.includes(page.bestMeta);
  const metaAcOk = descAc ? all.includes(descAc) : null;
  const h1Ok = h1Ac ? all.includes(h1Ac) : null;
  const hasExactWebpage =
    all.includes(`${page.url}#webpage`) ||
    all.includes(page.url.replace("https://www.huntlo.ai", "") + "#webpage");
  const hasAuditJsonLdImport = /voiceAiAuditJsonLd/.test(all);
  const hasAnyJsonLd =
    hasAuditJsonLdImport ||
    /voiceProductGraphJsonLd|voiceServiceGraphJsonLd|collectionPageGraphJsonLd|contactPageJsonLd|articleGraphJsonLd|JsonLd/.test(
      all,
    );

  console.log(`\n#${page.n} ${page.url.replace("https://www.huntlo.ai", "")}`);
  console.log(`  titleOk=${titleOk} metaROk=${metaROk} metaAcOk=${metaAcOk} h1Ok=${h1Ok}`);
  console.log(
    `  jsonLdAny=${hasAnyJsonLd} auditImport=${hasAuditJsonLdImport} webpageId=${hasExactWebpage}`,
  );
  console.log(`  ogPath=${ogPath} ogFile=${ogFileOk}`);
  if (h1Ac) console.log(`  need H1: ${h1Ac}`);
  if (descAc) console.log(`  need AC desc: ${descAc}`);
  if (!titleOk) console.log(`  need title: ${page.bestTitle}`);
  if (!metaROk) console.log(`  need R meta: ${page.bestMeta}`);
}
