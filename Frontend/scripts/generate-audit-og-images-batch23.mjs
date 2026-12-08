/**
 * SEO audit batch: 23 capability / learn / tools / solutions OG images.
 * Usage: node scripts/generate-audit-og-images-batch23.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "public", "og_image");
const logoPath = path.join(root, "public", "huntlologo.png");

const PAGES = [
  {
    file: "capabilities-ai-candidate-matching.jpg",
    headline: "AI Candidate Matching Software",
    sub: "Rank by career paths, skills & screening-call answers",
  },
  {
    file: "capabilities-ai-candidate-engagement.jpg",
    headline: "AI Candidate Engagement Software",
    sub: "AI follow-up calls, role answers & timely updates",
  },
  {
    file: "capabilities-ai-interview-scheduling.jpg",
    headline: "AI Interview Scheduling Software",
    sub: "Self-scheduling, panels, time zones & AI confirmations",
  },
  {
    file: "capabilities-ai-recruitment-assessments.jpg",
    headline: "AI Recruitment Assessments",
    sub: "Role-based skill tests scored into each profile",
  },
  {
    file: "capabilities-ai-recruitment-crm.jpg",
    headline: "AI Recruitment CRM Software",
    sub: "History, calls, messages & AI re-engagement",
  },
  {
    file: "capabilities-ai-talent-pool-management.jpg",
    headline: "AI Talent Pool Management Software",
    sub: "AI voice & WhatsApp keep talent warm",
  },
  {
    file: "capabilities-ai-recruitment-analytics.jpg",
    headline: "AI Recruitment Analytics & Reporting",
    sub: "Call volumes, response rates & time-to-hire",
  },
  {
    file: "capabilities-recruitment-workflow-automation.jpg",
    headline: "Recruitment Workflow Automation with AI Voice",
    sub: "AI voice screens, schedules & follows up",
  },
  {
    file: "learn-what-is-ai-hiring-intelligence.jpg",
    headline: "What Is AI Hiring Intelligence?",
    sub: "Candidate, call & pipeline data for faster decisions",
  },
  {
    file: "learn-what-is-candidate-intelligence.jpg",
    headline: "What Is Candidate Intelligence?",
    sub: "Skills, availability & intent from every interaction",
  },
  {
    file: "learn-ai-hiring-orchestration.jpg",
    headline: "What Is AI Hiring Orchestration?",
    sub: "Sourcing, screening, scheduling & follow-ups connected",
  },
  {
    file: "tools-hub.jpg",
    headline: "Free AI Hiring Calculators & Tools",
    sub: "Cost-per-hire, automation ROI & more",
  },
  {
    file: "tools-cost-per-hire-calculator.jpg",
    headline: "Cost Per Hire Calculator: Free Formula",
    sub: "ANSI/SHRM formula with a shareable breakdown",
  },
  {
    file: "tools-recruitment-automation-roi-calculator.jpg",
    headline: "Recruitment Automation ROI Calculator",
    sub: "Estimate time & cost savings from AI voice agents",
  },
  {
    file: "solutions-rpo.jpg",
    headline: "AI Platform for RPO Providers",
    sub: "Sourcing, voice screening & per-client reporting",
  },
  {
    file: "solutions-executive-search.jpg",
    headline: "AI Support for Executive Search Firms",
    sub: "Research coordination, engagement & follow-ups",
  },
  {
    file: "solutions-it-staffing.jpg",
    headline: "AI Voice Screening for IT Staffing",
    sub: "Skills, availability & notice period by voice",
  },
  {
    file: "solutions-healthcare-recruitment.jpg",
    headline: "AI Voice Hiring for Healthcare Recruitment",
    sub: "Shifts, location, certifications & availability",
  },
  {
    file: "solutions-manufacturing-recruitment.jpg",
    headline: "AI Voice Hiring for Manufacturing Recruitment",
    sub: "Plant & production hiring across sites",
  },
  {
    file: "solutions-bpo-recruitment.jpg",
    headline: "AI BPO Recruitment Software for Volume Hiring",
    sub: "Communication, shifts & availability by voice",
  },
  {
    file: "solutions-campus-recruitment.jpg",
    headline: "AI Campus Recruitment Software",
    sub: "Student calls, assessments & interview scheduling",
  },
  {
    file: "solutions-recruitment-firms.jpg",
    headline: "AI Hiring Infrastructure for Recruitment Firms",
    sub: "Sourcing, AI voice screening & follow-ups",
  },
  {
    file: "solutions-startups.jpg",
    headline: "AI Hiring for Startups Without a Recruiting Team",
    sub: "Source, voice-screen & schedule — founders meet the best",
  },
];

function escapeXml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function wrapHeadline(headline, maxChars = 28) {
  const words = headline.split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function waveformBars() {
  const heights = [28, 46, 72, 98, 64, 110, 86, 52, 120, 74, 96, 58, 108, 70, 44, 88, 62, 100, 48, 76];
  return heights
    .map((h, i) => {
      const x = 720 + i * 18;
      const y = 315 - h / 2;
      return `<rect x="${x}" y="${y}" width="10" height="${h}" rx="5" fill="#0050cb" opacity="${0.55 + (i % 5) * 0.08}"/>`;
    })
    .join("");
}

function buildSvg(headline, sub) {
  const lines = wrapHeadline(headline);
  const lineSvgs = lines
    .map(
      (line, i) =>
        `<text x="64" y="${210 + i * 52}" font-family="Arial, Helvetica, sans-serif" font-size="42" font-weight="700" fill="#0b1f4d">${escapeXml(line)}</text>`,
    )
    .join("");
  const subY = 210 + lines.length * 52 + 28;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#f5f8ff"/>
      <stop offset="100%" stop-color="#e8efff"/>
    </linearGradient>
    <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8eb0ff" stop-opacity="0.15"/>
      <stop offset="50%" stop-color="#0050cb" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#8eb0ff" stop-opacity="0.12"/>
    </linearGradient>
    <radialGradient id="glow" cx="78%" cy="48%" r="35%">
      <stop offset="0%" stop-color="#0050cb" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#0050cb" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <path d="M0 520 C200 470 400 560 600 510 C800 460 1000 540 1200 490 L1200 630 L0 630 Z" fill="url(#wave)"/>
  <circle cx="900" cy="315" r="150" fill="none" stroke="#0050cb" stroke-opacity="0.12" stroke-width="2"/>
  <circle cx="900" cy="315" r="110" fill="none" stroke="#0050cb" stroke-opacity="0.18" stroke-width="2"/>
  ${waveformBars()}
  <rect x="64" y="150" width="72" height="4" rx="2" fill="#0050cb"/>
  ${lineSvgs}
  <text x="64" y="${subY}" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#5a6478">${escapeXml(sub)}</text>
  <g transform="translate(64, 545)">
    <rect x="0" y="0" width="118" height="34" rx="17" fill="#eef3ff" stroke="#c5d4f5"/>
    <text x="59" y="22" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="600" fill="#0050cb">Hindi</text>
    <rect x="128" y="0" width="118" height="34" rx="17" fill="#eef3ff" stroke="#c5d4f5"/>
    <text x="187" y="22" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="600" fill="#0050cb">English</text>
    <rect x="256" y="0" width="168" height="34" rx="17" fill="#eef3ff" stroke="#c5d4f5"/>
    <text x="340" y="22" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="600" fill="#0050cb">Regional langs</text>
  </g>
</svg>`;
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const logo = await sharp(logoPath).resize({ width: 160, height: 40, fit: "inside" }).png().toBuffer();

  for (const page of PAGES) {
    const svg = Buffer.from(buildSvg(page.headline, page.sub));
    const outPath = path.join(outDir, page.file);
    await sharp(svg)
      .composite([{ input: logo, left: 64, top: 48 }])
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(outPath);
    console.log("wrote", page.file);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
