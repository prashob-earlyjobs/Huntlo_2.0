import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const pages = [
  { id: 21, route: "app/(marketing)/us/ai-candidate-re-engagement/page.tsx", want: "US Service + FAQ", helper: "marketingPageJsonLd" },
  { id: 22, route: "app/(marketing)/us/ai-contract-staffing-automation/page.tsx", want: "US Service + FAQ", helper: "marketingPageJsonLd" },
  { id: 23, route: "app/(marketing)/us/ai-recruiting-agents/page.tsx", want: "US Service + FAQ", helper: "marketingPageJsonLd" },
  { id: 24, route: "app/(marketing)/us/recruitment-agency-automation/page.tsx", want: "US Service + FAQ", helper: "marketingPageJsonLd" },
  { id: 25, route: "app/(marketing)/in/ai-voice-interview-reminder-calls/page.tsx", want: "IN Service + langs + FAQ", helper: "marketingPageJsonLd" },
  { id: 26, route: "app/(marketing)/in/ai-voice-security-facility-staffing/page.tsx", want: "IN Service + langs + FAQ", helper: "marketingPageJsonLd" },
  { id: 27, route: "app/(marketing)/in/ai-voice-interview-scheduling/page.tsx", want: "IN Service + langs + FAQ", helper: "marketingPageJsonLd" },
  { id: 28, route: "app/(marketing)/in/ai-recruitment-calling-staffing-agencies/page.tsx", want: "IN Service + langs + FAQ", helper: "marketingPageJsonLd" },
  { id: 29, route: "app/(marketing)/in/ai-voice-logistics-warehouse-hiring/page.tsx", want: "IN Service + langs + FAQ", helper: "marketingPageJsonLd" },
  { id: 30, route: "app/(marketing)/in/ai-voice-candidate-follow-up/page.tsx", want: "IN Service + langs + FAQ", helper: "marketingPageJsonLd" },
  { id: 31, route: "app/(marketing)/in/ai-recruitment-call-management/page.tsx", want: "IN Service + langs + FAQ", helper: "marketingPageJsonLd" },
  { id: 32, route: "app/(marketing)/in/ai-voice-campus-fresher-hiring/page.tsx", want: "IN Service + langs + FAQ", helper: "marketingPageJsonLd" },
  { id: 33, route: "app/(marketing)/in/ai-voice-retail-frontline-hiring/page.tsx", want: "IN Service + langs + FAQ", helper: "voiceServiceGraphJsonLd" },
  { id: 34, route: "app/(marketing)/ai-recruiting-staffing-agencies/page.tsx", want: "WebPage + Service + FAQ", helper: "voiceServiceGraphJsonLd" },
  { id: 35, route: "app/(marketing)/huntlo360/page.tsx", want: "WebPage + SoftwareApplication + FAQ", helper: "voiceProductGraphJsonLd" },
  { id: 36, route: "app/(marketing)/gcc-recruitment-software/page.tsx", want: "WebPage + Service + FAQ", helper: "voiceServiceGraphJsonLd" },
  { id: 37, route: "app/(v2)/solutions/candidate-qualification/page.tsx", want: "WebPage + Service + FAQ", helper: "voiceServiceGraphJsonLd" },
  { id: 38, route: "app/(v2)/solutions/hr-coordination/page.tsx", want: "WebPage + Service + FAQ", helper: "voiceServiceGraphJsonLd" },
  { id: 39, route: "app/(v2)/solutions/candidate-sourcing/page.tsx", want: "WebPage + Service + FAQ", helper: "voiceServiceGraphJsonLd" },
  { id: 40, route: "app/(v2)/solutions/ai-screening/page.tsx", want: "WebPage + Service + FAQ", helper: "voiceServiceGraphJsonLd" },
];

let failed = 0;
for (const p of pages) {
  const full = path.join(root, p.route);
  const text = fs.readFileSync(full, "utf8");
  const hasJsonLd = text.includes("JsonLd");
  const hasHelper = text.includes(p.helper);
  const hasFaq =
    text.includes("faqPageJsonLd") ||
    p.helper === "marketingPageJsonLd"; // FAQ bundled inside marketingPageJsonLd when FAQs exist
  const ok = hasJsonLd && hasHelper;
  if (!ok) failed++;
  console.log(
    `#${p.id} ${ok ? "OK" : "FAIL"} helper=${hasHelper} JsonLd=${hasJsonLd} faqHint=${hasFaq} want=${p.want}`
  );
}

// Inspect helpers for schema types
const jsonLd = fs.readFileSync(path.join(root, "lib/jsonLd.ts"), "utf8");
const helpers = [
  "marketingPageJsonLd",
  "voiceServiceGraphJsonLd",
  "voiceProductGraphJsonLd",
];
console.log("\n--- helper type coverage ---");
for (const h of helpers) {
  const re = new RegExp(`export function ${h}[\\s\\S]*?^export function `, "m");
  const m = jsonLd.match(re) || jsonLd.match(new RegExp(`export function ${h}[\\s\\S]*$`));
  const block = m ? m[0].slice(0, 2500) : "";
  const types = [...block.matchAll(/"@type"\s*:\s*"([^"]+)"/g)].map((x) => x[1]);
  const area = /areaServed/.test(block);
  const langs = /availableLanguage/.test(block);
  const soft = /SoftwareApplication/.test(block);
  console.log(`${h}: types=[${[...new Set(types)].join(", ")}] areaServed=${area} availableLanguage=${langs} SoftwareApplication=${soft}`);
}

console.log(failed === 0 ? "\nALL PAGES EMIT JsonLd" : `\n${failed} PAGE(S) MISSING JsonLd`);
process.exit(failed === 0 ? 0 : 1);
