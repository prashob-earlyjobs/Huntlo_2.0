/**
 * Page-specific 1200×630 OG images for remaining shared Platform.jpg pages.
 * Usage: node scripts/generate-remaining-audit-og-images.mjs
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
    file: "us-ai-recruiting-automation-multi-location.jpg",
    headline: "AI Recruiting Automation for Multi-Location Hiring",
    sub: "AI voice screening, location matching and scheduling",
  },
  {
    file: "us-ai-recruiting-automation-healthcare-staffing.jpg",
    headline: "AI Recruiting Automation for Healthcare Staffing",
    sub: "Voice calls for shifts, availability and interview scheduling",
  },
  {
    file: "us-ai-recruiting-workflow-integration.jpg",
    headline: "AI Recruiting Workflow Integration with Your ATS",
    sub: "Voice call outcomes, transcripts and next steps",
  },
  {
    file: "agents-hub.jpg",
    headline: "AI Agents for Voice Hiring Workflows",
    sub: "Screening, scheduling and outreach with human review",
  },
  {
    file: "agents-ai-hiring-agent.jpg",
    headline: "AI Hiring Agent for Recruitment Coordination",
    sub: "Voice conversations that route a reviewable next step",
  },
  {
    file: "agents-ai-voice-interviews.jpg",
    headline: "AI Voice Interviews for First-Round Screening",
    sub: "Structured first-round answers for recruiter review",
  },
  {
    file: "agents-ai-survey-agent.jpg",
    headline: "AI Survey Agent for Employee Feedback",
    sub: "Conversational surveys with summarised responses",
  },
  {
    file: "agents-ai-rehiring-agent.jpg",
    headline: "AI Rehiring Agent for Former Employees",
    sub: "Voice outreach to alumni talent",
  },
  {
    file: "agents-ai-onboarding-agent.jpg",
    headline: "AI Onboarding Agent for Offer-to-Joining",
    sub: "Voice calls that prepare new hires to join",
  },
  {
    file: "agents-bpo-voice-screening.jpg",
    headline: "BPO Voice Screening for Support Hiring",
    sub: "Voice screens for communication and availability",
  },
  {
    file: "agents-candidate-experience-surveys.jpg",
    headline: "Candidate Experience Surveys by Voice",
    sub: "Voice feedback across the candidate journey",
  },
  {
    file: "agents-high-volume-candidate-screening.jpg",
    headline: "High-Volume Candidate Screening by Voice",
    sub: "First-round voice screens for large applicant queues",
  },
  {
    file: "agents-high-volume-hiring-workflows.jpg",
    headline: "High-Volume Hiring Workflows with Voice",
    sub: "Voice workflows for bulk recruitment campaigns",
  },
  {
    file: "agents-exit-interview-agent.jpg",
    headline: "Exit Interview Agent for Employee Feedback",
    sub: "Voluntary exit feedback captured by voice",
  },
  {
    file: "agents-dormant-candidate-reactivation.jpg",
    headline: "Dormant Candidate Reactivation by Voice",
    sub: "Voice outreach to past applicants",
  },
  {
    file: "agents-frontline-candidate-screening.jpg",
    headline: "Frontline Candidate Screening by Voice",
    sub: "Voice screens for logistics, retail and warehouse roles",
  },
  {
    file: "agents-frontline-workforce-onboarding.jpg",
    headline: "Frontline Workforce Onboarding by Voice",
    sub: "Voice onboarding for distributed frontline joiners",
  },
  {
    file: "agents-seasonal-workforce-rehiring.jpg",
    headline: "Seasonal Workforce Rehiring by Voice",
    sub: "Voice campaigns for seasonal return hiring",
  },
  {
    file: "agents-staffing-agency-screening.jpg",
    headline: "Staffing Agency Screening by Voice",
    sub: "Voice screening across client requirements",
  },
  {
    file: "agents-workforce-availability-refresh.jpg",
    headline: "Workforce Availability Refresh by Voice",
    sub: "Voice updates for availability and preferences",
  },
  {
    file: "agents-recruitment-agency-hiring-agent.jpg",
    headline: "Recruitment Agency Hiring Agent by Voice",
    sub: "Voice coordination for agency hiring operations",
  },
  {
    file: "agents-former-employee-rehiring.jpg",
    headline: "Former Employee Rehiring by Voice",
    sub: "Voice workflow for alumni rehiring",
  },
  {
    file: "ai-voice-screening-high-volume-hiring.jpg",
    headline: "AI Voice Screening for High-Volume Hiring",
    sub: "Consistent first-round questions and transcripts",
  },
  {
    file: "bulk-ai-calling-recruitment.jpg",
    headline: "Bulk AI Calling for Recruitment",
    sub: "Structured first-round outreach with recruiter review",
  },
  {
    file: "multilingual-recruitment.jpg",
    headline: "Multilingual AI Candidate Engagement",
    sub: "Hindi, English and regional language voice calls",
  },
  {
    file: "agents-interview-scheduling-agent.jpg",
    headline: "AI Interview Coordination with Voice Reminders",
    sub: "Voice reminders that reduce interview no-shows",
  },
  {
    file: "agents-joining-confirmation.jpg",
    headline: "AI Voice Calls for Joining Confirmation",
    sub: "Confirm joining dates, documents and readiness",
  },
  {
    file: "agents-pre-joining-engagement.jpg",
    headline: "AI Pre-Joining Follow-up Calls",
    sub: "Voice check-ins before joining day",
  },
  {
    file: "agents-onboarding-document-readiness.jpg",
    headline: "Day-1 Readiness: AI Onboarding Document Calls",
    sub: "Voice follow-up for onboarding documents",
  },
  {
    file: "agents-new-hire-check-in-surveys.jpg",
    headline: "AI New-Hire Check-In Calls",
    sub: "30/60/90 day voice check-ins",
  },
  {
    file: "agents-employee-pulse-surveys.jpg",
    headline: "AI Employee Pulse Surveys by Voice",
    sub: "Short voice pulse surveys for frontline teams",
  },
  {
    file: "agents-ai-screening-agent.jpg",
    headline: "AI Screening Solutions with Voice Calls",
    sub: "Call, evaluate and shortlist with transcripts",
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
