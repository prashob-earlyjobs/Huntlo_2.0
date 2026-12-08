/**
 * OG images (1200×630) for SEO audit batch of 21 pages.
 * Usage: node scripts/generate-audit-og-images-batch21.mjs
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
    file: "us-ai-recruiting-workflow-intelligence.jpg",
    headline: "AI Recruitment Workflow Intelligence Software",
    sub: "Surface delays, drop-offs & bottlenecks across calls and stages",
  },
  {
    file: "in-ai-voice-candidate-availability.jpg",
    headline: "AI Voice Candidate Availability Screening",
    sub: "Confirm availability, joining date, location & notice period",
  },
  {
    file: "in-ai-voice-field-sales-hiring.jpg",
    headline: "AI Voice Hiring for Field Sales Teams",
    sub: "Screen for territory, two-wheeler, language & availability",
  },
  {
    file: "in-ai-voice-inside-sales-hiring.jpg",
    headline: "AI Voice Hiring for Inside Sales & Telecallers",
    sub: "Check communication, language & shift availability",
  },
  {
    file: "recruiting-workflow-automation.jpg",
    headline: "Recruiting Workflow Automation with AI Voice",
    sub: "Screening, scheduling & follow-ups — recruiters decide",
  },
  {
    file: "automated-candidate-follow-up.jpg",
    headline: "Automated Candidate Follow-up with AI Voice",
    sub: "Voice, WhatsApp & email so no candidate drops off",
  },
  {
    file: "gcc-hiring-platform.jpg",
    headline: "GCC Hiring Platform with AI Voice Screening",
    sub: "AI sourcing, voice screening & governed GCC workflows",
  },
  {
    file: "ai-recruiting-for-gccs.jpg",
    headline: "AI Recruiting for Global Capability Centers",
    sub: "Source, voice-screen & coordinate with recruiter oversight",
  },
  {
    file: "gcc-talent-intelligence.jpg",
    headline: "GCC Talent Intelligence Platform",
    sub: "Candidate signals, call insights & market data for GCCs",
  },
  {
    file: "gcc-sourcing-automation.jpg",
    headline: "GCC Sourcing Automation with AI",
    sub: "Find & rank talent, then hand off to voice outreach",
  },
  {
    file: "solutions-hr-follow-ups.jpg",
    headline: "AI HR Follow-up Calls for Candidates & Employees",
    sub: "Voice follow-ups after offer or joining",
  },
  {
    file: "solutions-concern-identification.jpg",
    headline: "AI Concern Identification in Hiring Calls",
    sub: "Surface questions, risks & red flags before recruiters join",
  },
  {
    file: "industries-hub.jpg",
    headline: "AI Voice Hiring for Every Industry",
    sub: "Screen, schedule & follow up across logistics, retail, BPO & more",
  },
  {
    file: "resources-ai-hiring.jpg",
    headline: "AI Hiring Resources & Guides",
    sub: "Guides on AI voice agents, agentic hiring & recruiting ops",
  },
  {
    file: "Documentation.jpg",
    headline: "Huntlo Documentation | AI Voice Agents",
    sub: "Voice agents, integrations, workflows & admin settings",
  },
  {
    file: "contact-voice.jpg",
    headline: "Contact Huntlo | AI Voice Agents for Hiring",
    sub: "Book a demo or start a free trial",
  },
  {
    file: "human-ai-hiring.jpg",
    headline: "Human + AI Hiring: Recruiters Stay in Control",
    sub: "AI voice agents with recruiter oversight & judgment",
  },
  {
    file: "autonomous-recruiting.jpg",
    headline: "Autonomous Recruiting with Recruiter Guardrails",
    sub: "Multi-step AI tasks within rules recruiters set & review",
  },
  {
    file: "future-of-hiring-infrastructure.jpg",
    headline: "The Future of Hiring Infrastructure Is Voice",
    sub: "Connected AI infrastructure — voice for frontline & volume hiring",
  },
  {
    file: "capabilities-ai-candidate-sourcing.jpg",
    headline: "AI Candidate Sourcing Software: Features",
    sub: "Natural-language criteria, ranking & voice outreach handoff",
  },
  {
    file: "capabilities-vibe-sourcing.jpg",
    headline: "Vibe Sourcing Feature: How It Works",
    sub: "Rank by intent, context & working style from plain language",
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
