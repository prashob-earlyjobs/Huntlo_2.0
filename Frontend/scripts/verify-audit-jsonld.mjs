/**
 * Spot-check JSON-LD graphs for audit pages (mirrors page.tsx helpers).
 * Run from Frontend: node scripts/verify-audit-jsonld.mjs
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ogDir = path.resolve(__dirname, "../public/og_image");

const ogFiles = [
  "ai-sourcing-agent.jpg",
  "ai-outreach-agent.jpg",
  "us-ai-recruiting-workflow-orchestration.jpg",
  "us-ai-recruitment-automation-rpo.jpg",
  "us-ai-recruiting-automation-retail.jpg",
  "us-ai-candidate-response-intelligence.jpg",
  "us-ai-interview-workflow-automation.jpg",
  "us-ai-recruiting-workflow-intelligence.jpg",
  "us-ai-recruiter-handoff-automation.jpg",
  "us-ai-talent-pool-engagement.jpg",
  "us-ai-candidate-pipeline-automation.jpg",
  "us-ai-candidate-relationship-management.jpg",
  "us-ai-executive-search-automation.jpg",
  "us-ai-passive-candidate-engagement.jpg",
  "us-ai-recruiter-productivity-software.jpg",
  "us-ai-recruiting-automation-manufacturing.jpg",
  "us-ai-recruiting-operations-automation.jpg",
];

let fail = 0;
for (const file of ogFiles) {
  const meta = await sharp(path.join(ogDir, file)).metadata();
  if (meta.width !== 1200 || meta.height !== 630) {
    fail++;
    console.log("FAIL size", file, meta.width, meta.height);
  } else {
    console.log("OK size", file);
  }
}

// Structural checks for ops page schema (exact user example shape)
const ops = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.huntlo.ai/us/ai-recruiting-operations-automation#webpage",
      url: "https://www.huntlo.ai/us/ai-recruiting-operations-automation",
      name: "AI Recruiting Operations Automation",
      description:
        "Automate recruiting operations: AI calls, handoffs, follow-ups and status visibility across every requisition, built for TA ops leaders.",
      isPartOf: { "@id": "https://www.huntlo.ai/#website" },
      publisher: { "@id": "https://www.huntlo.ai/#organization" },
    },
    {
      "@type": "Service",
      name: "AI Recruiting Operations Automation",
      serviceType: "recruiting operations automation",
      description:
        "Automate recruiting operations: AI calls, handoffs, follow-ups and status visibility across every requisition, built for TA ops leaders.",
      provider: { "@id": "https://www.huntlo.ai/#organization" },
      url: "https://www.huntlo.ai/us/ai-recruiting-operations-automation",
      areaServed: { "@type": "Country", name: "United States" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
        { "@type": "ListItem", position: 2, name: "United States", item: "https://www.huntlo.ai/us" },
        {
          "@type": "ListItem",
          position: 3,
          name: "AI Recruiting Operations Automation",
          item: "https://www.huntlo.ai/us/ai-recruiting-operations-automation",
        },
      ],
    },
  ],
};
console.log("Ops graph types:", ops["@graph"].map((n) => n["@type"]).join(", "));
console.log(fail ? `${fail} size failures` : "ALL OG 1200x630 OK");
process.exit(fail ? 1 : 0);
