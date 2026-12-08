/**
 * Regenerates OG images for pages that used non-brand (AI-drawn) logos.
 * Usage: node scripts/generate-og-images-brand-fix.mjs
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
  // Batch 2 — fake-logo / wrong-style OG images
  {
    file: "screening.jpg",
    headline: "AI Candidate Screening by Phone Call",
    sub: "Role questions, availability & pay checks with transcripts and scores",
  },
  {
    file: "platform-hub.jpg",
    headline: "Huntlo Platform: Voice AI Agents for Hiring & HR",
    sub: "Screening, scheduling, joining confirmation & employee check-ins",
  },
  {
    file: "conversation-intelligence.jpg",
    headline: "Conversation Intelligence for Recruiting Calls",
    sub: "Transcripts, summaries, intent & red flags ready for the next action",
  },
  {
    file: "ai-hiring-infrastructure.jpg",
    headline: "AI Hiring Infrastructure Built on Voice Agents",
    sub: "Voice agents, candidate intelligence & workflows at any volume",
  },
  {
    file: "ai-recruiting-agent.jpg",
    headline: "AI Recruiting Agent for India Hiring",
    sub: "Call, screen & follow up in Hindi, English & regional languages",
  },
  {
    file: "in-ai-voice-candidate-screening.jpg",
    headline: "AI Voice Candidate Screening for India",
    sub: "Skills, availability & pay checks with transcripts and shortlists",
  },
  {
    file: "in-ai-voice-delivery-partner-hiring.jpg",
    headline: "AI Voice Hiring for Delivery Partners",
    sub: "Availability, location, vehicle & experience screens with transcripts",
  },
  {
    file: "in-ai-voice-candidate-database-reactivation.jpg",
    headline: "Reactivate Candidate Database with AI Voice",
    sub: "Re-engage past applicants and move warm talent into pipelines",
  },
  {
    file: "ai-hiring-agents.jpg",
    headline: "AI Hiring Agents for End-to-End Recruiting",
    sub: "Source, screen, schedule & follow up — recruiters approve every decision",
  },
  {
    file: "ai-onboarding-agents.jpg",
    headline: "AI Onboarding Agents with Voice Confirmation",
    sub: "Confirm joining details, documents & day-one readiness by voice",
  },
  {
    file: "ai-retention-agents.jpg",
    headline: "AI Retention Agents for Employee Check-ins",
    sub: "Voice check-ins that surface issues early with human follow-up",
  },
  {
    file: "pricing-voice.jpg",
    headline: "Huntlo Pricing for AI Voice Agents",
    sub: "Simple plans with a 7-day free trial — scale screening & follow-ups",
  },
  {
    file: "about-voice.jpg",
    headline: "About Huntlo | Voice AI for Hiring & HR",
    sub: "AI voice agents that call, screen, schedule & follow up",
  },
  {
    file: "faqs-voice.jpg",
    headline: "Huntlo FAQs: AI Voice Agents for Hiring",
    sub: "Languages, pricing, ATS, transcripts & recruiter control",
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
