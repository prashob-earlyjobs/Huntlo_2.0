/**
 * Verifies exact Best Title / Best Meta for the 21-page SEO audit batch.
 * Usage: node scripts/verify-seo-batch21.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const EXPECTED = [
  {
    id: "1",
    path: "/us/ai-recruitment-workflow-intelligence",
    title: "AI Recruitment Workflow Intelligence Software | Huntlo",
    description:
      "See where hiring stalls: workflow intelligence surfaces delays, drop-offs and bottlenecks across calls and stages so teams fix them fast.",
    files: ["lib/aiRecruitmentWorkflowIntelligence.ts"],
    og: "public/og_image/us-ai-recruiting-workflow-intelligence.jpg",
  },
  {
    id: "2",
    path: "/in/ai-voice-candidate-availability-screening",
    title: "AI Voice Candidate Availability Screening | Huntlo",
    description:
      "AI calls confirm availability, joining date, location and notice period before interviews, so recruiters only spend time on candidates who can join.",
    files: ["lib/aiVoiceCandidateAvailabilityScreening.ts"],
    og: "public/og_image/in-ai-voice-candidate-availability.jpg",
  },
  {
    id: "3",
    path: "/in/ai-voice-field-sales-hiring",
    title: "AI Voice Hiring for Field Sales Teams | Huntlo",
    description:
      "AI calls screen field sales candidates for territory, two-wheeler, language and availability, then schedule interviews with your sales managers.",
    files: ["lib/aiVoiceFieldSalesHiring/index.ts"],
    og: "public/og_image/in-ai-voice-field-sales-hiring.jpg",
  },
  {
    id: "4",
    path: "/in/ai-voice-inside-sales-hiring",
    title: "AI Voice Hiring for Inside Sales & Telecallers | Huntlo",
    description:
      "Screen inside sales and telecaller candidates with AI voice calls that check communication, language and shift availability.",
    files: ["lib/aiVoiceInsideSalesHiring.ts"],
    og: "public/og_image/in-ai-voice-inside-sales-hiring.jpg",
  },
  {
    id: "5",
    path: "/recruiting-workflow-automation",
    title: "Recruiting Workflow Automation with AI Voice | Huntlo",
    description:
      "Automate recruiting workflows so AI voice agents handle screening, scheduling and follow-ups while recruiters stay in control of decisions.",
    files: ["lib/recruitingWorkflowAutomation.ts"],
    og: "public/og_image/recruiting-workflow-automation.jpg",
  },
  {
    id: "6",
    path: "/automated-candidate-follow-up",
    title: "Automated Candidate Follow-up with AI Voice | Huntlo",
    description:
      "Automate candidate follow-ups with AI voice calls, WhatsApp and email so no candidate drops off between stages.",
    files: ["lib/automatedCandidateFollowUp.ts"],
    og: "public/og_image/automated-candidate-follow-up.jpg",
  },
  {
    id: "7",
    path: "/gcc-hiring-platform",
    title: "GCC Hiring Platform with AI Voice Screening | Huntlo",
    description:
      "Build GCC teams faster with AI sourcing, voice screening and governed hiring workflows for engineering, data and operations roles.",
    files: ["lib/gccHiringPlatform.ts"],
    og: "public/og_image/gcc-hiring-platform.jpg",
  },
  {
    id: "8",
    path: "/ai-recruiting-for-gccs",
    title: "AI Recruiting for Global Capability Centers | Huntlo",
    description:
      "AI recruiting for GCCs: source, voice-screen and coordinate engineering and operations talent with recruiter oversight.",
    files: ["lib/aiRecruitingForGccs.ts"],
    og: "public/og_image/ai-recruiting-for-gccs.jpg",
  },
  {
    id: "9",
    path: "/gcc-talent-intelligence",
    title: "GCC Talent Intelligence Platform | Huntlo",
    description:
      "Get talent intelligence for GCC hiring: candidate signals, call insights and market data to build engineering and operations teams faster.",
    files: ["lib/gccTalentIntelligence.ts"],
    og: "public/og_image/gcc-talent-intelligence.jpg",
  },
  {
    id: "10",
    path: "/gcc-sourcing-automation",
    title: "GCC Sourcing Automation with AI | Huntlo",
    description:
      "Automate GCC sourcing with AI that finds and ranks engineering and operations talent, then hands them to voice outreach.",
    files: ["lib/gccSourcingAutomation.ts"],
    og: "public/og_image/gcc-sourcing-automation.jpg",
  },
  {
    id: "11",
    path: "/solutions/hr-follow-ups",
    title: "AI HR Follow-up Calls for Candidates & Employees | Huntlo",
    description:
      "Automate HR follow-ups with AI voice calls for candidates and new hires, so nothing falls through after offer or joining.",
    files: ["lib/solutions/hrFollowUps.ts"],
    og: "public/og_image/solutions-hr-follow-ups.jpg",
  },
  {
    id: "12",
    path: "/solutions/concern-identification",
    title: "AI Concern Identification in Hiring Calls | Huntlo",
    description:
      "Identify candidate concerns early with AI voice calls that surface questions, risks and red flags before the recruiter joins.",
    files: ["lib/solutions/concernIdentification.ts"],
    og: "public/og_image/solutions-concern-identification.jpg",
  },
  {
    id: "13",
    path: "/industries",
    title: "AI Voice Hiring for Every Industry | Huntlo",
    description:
      "See how AI voice agents screen, schedule and follow up with candidates across logistics, retail, BPO, manufacturing and more.",
    files: ["lib/industries/industriesOverview.ts"],
    og: "public/og_image/industries-hub.jpg",
  },
  {
    id: "14",
    path: "/resources",
    title: "AI Hiring Resources & Guides | Huntlo",
    description:
      "Guides, research and resources on AI voice agents, agentic hiring and building modern recruitment operations.",
    files: ["lib/resources/resourcesHub.ts"],
    og: "public/og_image/resources-ai-hiring.jpg",
  },
  {
    id: "15",
    path: "/docs",
    title: "Huntlo Documentation | AI Voice Agents",
    description:
      "Documentation for Huntlo AI voice agents, integrations, workflows and admin settings.",
    files: ["lib/marketingPages.ts"],
    og: "public/og_image/Documentation.jpg",
  },
  {
    id: "16",
    path: "/contact",
    title: "Contact Huntlo | AI Voice Agents for Hiring",
    description:
      "Contact Huntlo to see AI voice agents for screening, scheduling and follow-ups. Book a demo or start a free trial.",
    files: ["lib/marketingPages.ts"],
    og: "public/og_image/contact-voice.jpg",
  },
  {
    id: "17",
    path: "/human-ai-hiring",
    title: "Human + AI Hiring: Recruiters Stay in Control | Huntlo",
    description:
      "Huntlo combines AI voice agents with recruiter oversight so hiring scales without losing human judgment.",
    files: ["lib/platformCategoryPages.ts"],
    og: "public/og_image/human-ai-hiring.jpg",
  },
  {
    id: "18",
    path: "/autonomous-recruiting",
    title: "Autonomous Recruiting with Recruiter Guardrails | Huntlo",
    description:
      "Autonomous recruiting where AI agents handle multi-step tasks within the guardrails your recruiters set and review.",
    files: ["lib/platformCategoryPages.ts"],
    og: "public/og_image/autonomous-recruiting.jpg",
  },
  {
    id: "19",
    path: "/future-of-hiring-infrastructure",
    title: "The Future of Hiring Infrastructure Is Voice | Huntlo",
    description:
      "Why hiring is moving from disconnected tools to connected AI infrastructure, and why voice is becoming its main interface for frontline and volume hiring.",
    files: ["lib/platformCategoryPages.ts"],
    og: "public/og_image/future-of-hiring-infrastructure.jpg",
  },
  {
    id: "20",
    path: "/capabilities/ai-candidate-sourcing",
    title: "AI Candidate Sourcing Software: Features | Huntlo",
    description:
      "How Huntlo's AI sourcing works: natural-language role criteria, multi-source search, fit ranking and one-click handoff to AI voice outreach.",
    files: ["lib/capabilityPages.ts"],
    og: "public/og_image/capabilities-ai-candidate-sourcing.jpg",
  },
  {
    id: "21",
    path: "/capabilities/vibe-sourcing",
    title: "Vibe Sourcing Feature: How It Works | Huntlo",
    description:
      "How Vibe Sourcing works: describe the ideal hire in plain language and Huntlo ranks candidates by intent, context and working style.",
    files: ["lib/capabilityPages.ts"],
    og: "public/og_image/capabilities-vibe-sourcing.jpg",
  },
];

function extractQuotedAfter(source, key) {
  const re = new RegExp(`${key}\\s*:\\s*"((?:\\\\.|[^"\\\\])*)"`, "m");
  const m = source.match(re);
  return m ? m[1].replace(/\\"/g, '"').replace(/\\n/g, "\n") : null;
}

function extractSeoBlock(source, nearbyPathHint) {
  // Prefer SEO objects near path constants when possible.
  let idx = 0;
  if (nearbyPathHint) {
    const pathHit = source.indexOf(`"${nearbyPathHint}"`);
    if (pathHit >= 0) idx = Math.max(0, pathHit - 200);
  }
  const slice = source.slice(idx);
  const title = extractQuotedAfter(slice, "title");
  // description may be multi-line string concatenation — handle single-line first
  let description = null;
  const descSingle = slice.match(/description:\s*\n?\s*"((?:\\.|[^"\\])*)"/);
  if (descSingle) {
    description = descSingle[1];
  } else {
    const descConcat = slice.match(
      /description:\s*\n?\s*"((?:\\.|[^"\\])*)"\s*\+\s*\n?\s*"((?:\\.|[^"\\])*)"/,
    );
    if (descConcat) description = descConcat[1] + descConcat[2];
  }
  return { title, description };
}

let failures = 0;

for (const page of EXPECTED) {
  let foundTitle = null;
  let foundDesc = null;
  for (const rel of page.files) {
    const abs = path.join(root, rel);
    const src = fs.readFileSync(abs, "utf8");
    // For multi-entry files, search for the exact title string
    if (src.includes(`"${page.title}"`) || src.includes(`title: "${page.title}"`)) {
      foundTitle = page.title;
    }
    if (src.includes(`"${page.description}"`) || src.includes(page.description)) {
      foundDesc = page.description;
    }
    // marketingPages: title without forcing | Huntlo suffix for docs/contact
    if (!foundTitle) {
      const block = extractSeoBlock(src, page.path);
      if (block.title === page.title) foundTitle = block.title;
      if (block.description === page.description) foundDesc = block.description;
    }
  }

  const ogAbs = path.join(root, page.og);
  const ogOk = fs.existsSync(ogAbs);

  const titleOk = foundTitle === page.title;
  const descOk = foundDesc === page.description;

  if (!titleOk || !descOk || !ogOk) {
    failures += 1;
    console.log(`FAIL #${page.id} ${page.path}`);
    if (!titleOk) console.log(`  title missing/mismatch`);
    if (!descOk) console.log(`  description missing/mismatch`);
    if (!ogOk) console.log(`  og missing: ${page.og}`);
  } else {
    console.log(`OK   #${page.id} ${page.path}`);
  }
}

console.log(failures === 0 ? "\nAll 21 titles, metas, and OG files match." : `\n${failures} page(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
