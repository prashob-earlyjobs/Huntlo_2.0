/**
 * Generates 1200×630 Huntlo OG images (headline + voice waveform) for the page audit set.
 * Usage: node scripts/generate-audit-og-images.mjs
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
  // Core marketing
  {
    file: "recruitment-operations.jpg",
    headline: "Recruitment Operations Automation",
    sub: "AI voice calls, scheduling, reminders & TA reports",
  },
  {
    file: "whatsapp-recruiting.jpg",
    headline: "WhatsApp Recruiting with AI Voice Follow-ups",
    sub: "WhatsApp + voice handoffs so no candidate drops off",
  },
  {
    file: "interview-scheduling.jpg",
    headline: "AI Interview Scheduling with Voice Reminders",
    sub: "Self-scheduling + AI voice confirmations & reminders",
  },
  {
    file: "follow-up-automation.jpg",
    headline: "AI Follow-Up Automation with Voice Calls",
    sub: "Voice, WhatsApp & email follow-ups between stages",
  },
  {
    file: "ai-screening-agent.jpg",
    headline: "AI Screening Agent for Phone Screens",
    sub: "Call, ask role questions, score & shortlist with transcripts",
  },
  {
    file: "ai-interview-agent.jpg",
    headline: "AI Interview Agent for Scheduling & Reminders",
    sub: "Schedule, voice reminders & feedback — recruiters in charge",
  },
  {
    file: "ai-scheduling-agent.jpg",
    headline: "AI Scheduling Agent for Interviews",
    sub: "Voice confirmations & reminders across time zones",
  },
  {
    file: "recruiting-agents.jpg",
    headline: "AI Recruiting Agents for Full Hiring Workflow",
    sub: "Source, call, screen, schedule — recruiters approve",
  },
  {
    file: "huntlo360.jpg",
    headline: "Huntlo360: AI Native Hiring Operating System",
    sub: "Voice agents + workflows with recruiter approval",
  },
  {
    file: "gcc-recruitment-software.jpg",
    headline: "GCC Recruitment Software with AI Voice Screening",
    sub: "AI sourcing, voice screening & governed GCC workflows",
  },
  {
    file: "recruiting-workflow-automation.jpg",
    headline: "Recruiting Workflow Automation with AI Voice",
    sub: "AI voice agents for screening, scheduling & follow-ups",
  },
  {
    file: "automated-candidate-follow-up.jpg",
    headline: "Automated Candidate Follow-up with AI Voice",
    sub: "AI voice, WhatsApp & email between hiring stages",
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
    sub: "Candidate signals, call insights & market data for GCC hiring",
  },
  {
    file: "gcc-sourcing-automation.jpg",
    headline: "GCC Sourcing Automation with AI",
    sub: "Find, rank engineering & ops talent — hand off to voice outreach",
  },
  // US
  {
    file: "us-agentic-ai-recruiting-software.jpg",
    headline: "Agentic AI Recruiting Software with Voice Agents",
    sub: "US voice screening & follow-ups — recruiters approve",
  },
  {
    file: "us-ai-interview-scheduling.jpg",
    headline: "AI Interview Scheduling with Voice Agents",
    sub: "US scheduling with voice confirmations & reminders",
  },
  {
    file: "us-ai-candidate-re-engagement.jpg",
    headline: "AI Candidate Re-Engagement with Voice Agents",
    sub: "Revive dormant talent with AI voice follow-ups",
  },
  {
    file: "us-ai-contract-staffing.jpg",
    headline: "AI Contract Staffing with Voice Agents",
    sub: "Screen & follow up contract talent by voice",
  },
  {
    file: "us-ai-recruiting-agents.jpg",
    headline: "AI Recruiting Agents with Voice Agents",
    sub: "US recruiting agents with voice screening & follow-up",
  },
  {
    file: "us-recruitment-agency-automation.jpg",
    headline: "Recruitment Agency Automation with Voice Agents",
    sub: "Agency workflows with AI voice screening",
  },
  // Audit batch: sourcing + outreach + US workflow pages
  {
    file: "ai-sourcing-agent.jpg",
    headline: "AI Sourcing Agent for Recruiters",
    sub: "Search, rank & pass candidates to AI voice outreach",
  },
  {
    file: "ai-outreach-agent.jpg",
    headline: "AI Outreach Agent for Calls & Messages",
    sub: "Call, message & follow up — book the next step",
  },
  {
    file: "us-ai-recruiting-workflow-orchestration.jpg",
    headline: "AI Recruiting Workflow Orchestration",
    sub: "AI calls, replies, approvals & handoffs without reminders",
  },
  {
    file: "us-ai-recruitment-automation-rpo.jpg",
    headline: "AI Recruitment Automation for RPO",
    sub: "Screening calls & follow-ups across every client program",
  },
  {
    file: "us-ai-recruiting-automation-retail.jpg",
    headline: "AI Recruiting Automation for Retail",
    sub: "AI voice calls & texts for shifts, store & availability",
  },
  {
    file: "us-ai-candidate-response-intelligence.jpg",
    headline: "AI Candidate Response Intelligence",
    sub: "Read intent, flag urgency & route follow-ups",
  },
  {
    file: "us-ai-interview-workflow-automation.jpg",
    headline: "AI Interview Workflow Automation",
    sub: "Voice confirmations, reminders & panel coordination",
  },
  {
    file: "us-ai-recruiting-workflow-intelligence.jpg",
    headline: "AI Recruitment Workflow Intelligence Software",
    sub: "Delays, drop-offs & bottlenecks across calls and stages",
  },
  {
    file: "us-ai-recruiter-handoff-automation.jpg",
    headline: "AI Recruiter Handoff Automation",
    sub: "Handoffs with context, transcripts & next steps",
  },
  {
    file: "us-ai-talent-pool-engagement.jpg",
    headline: "AI Talent Pool Engagement Software",
    sub: "AI voice & WhatsApp to re-engage passive talent",
  },
  {
    file: "us-ai-candidate-pipeline-automation.jpg",
    headline: "AI Candidate Pipeline Automation",
    sub: "AI voice calls, follow-ups & recruiter handoffs",
  },
  {
    file: "us-ai-candidate-relationship-management.jpg",
    headline: "AI Candidate Relationship Management",
    sub: "History, calls & messages for later re-engagement",
  },
  {
    file: "us-ai-executive-search-automation.jpg",
    headline: "AI Automation for Executive Search Firms",
    sub: "Research, engagement & follow-ups for partners",
  },
  {
    file: "us-ai-passive-candidate-engagement.jpg",
    headline: "AI Passive Candidate Engagement",
    sub: "Personalised AI outreach with recruiter follow-up",
  },
  {
    file: "us-ai-recruiter-productivity-software.jpg",
    headline: "AI Recruiter Productivity Software",
    sub: "AI voice agents handle screening, scheduling & follow-ups",
  },
  {
    file: "us-ai-recruiting-automation-manufacturing.jpg",
    headline: "AI Recruiting Automation for Manufacturing",
    sub: "AI voice checks shift, location & availability",
  },
  {
    file: "us-ai-recruiting-operations-automation.jpg",
    headline: "AI Recruiting Operations Automation",
    sub: "AI calls, handoffs, follow-ups & status visibility",
  },
  // India
  {
    file: "in-ai-voice-interview-reminders.jpg",
    headline: "AI Interview Reminder Calls in Hindi & English",
    sub: "Confirm attendance & cut no-shows with voice",
  },
  {
    file: "in-ai-voice-security-facility.jpg",
    headline: "AI Voice Screening for Security & Facilities",
    sub: "Hindi, English and regional language calls for shifts, location and experience",
  },
  {
    file: "in-ai-voice-interview-scheduling.jpg",
    headline: "AI Interview Scheduling with Voice Confirmations",
    sub: "Confirmations & reminders in Hindi & English",
  },
  {
    file: "in-ai-voice-recruitment-calling.jpg",
    headline: "AI Recruitment Calling System for India",
    sub: "High-volume Hindi, English and regional language calls with transcripts",
  },
  {
    file: "in-ai-voice-logistics-warehouse.jpg",
    headline: "AI Voice Screening for Logistics & Warehouse",
    sub: "Shifts, location & availability by voice",
  },
  {
    file: "in-ai-voice-candidate-follow-up.jpg",
    headline: "AI Candidate Follow-up Calls in Hindi, English and Regional Languages",
    sub: "Re-engage candidates and move them forward",
  },
  {
    file: "in-ai-voice-call-management.jpg",
    headline: "AI Recruitment Call Management System",
    sub: "Voice agents, transcripts, scoring & handoff",
  },
  {
    file: "in-ai-voice-campus-fresher.jpg",
    headline: "AI Voice Screening for Campus Freshers",
    sub: "Skills, availability & interest by voice",
  },
  {
    file: "in-ai-voice-retail-frontline.jpg",
    headline: "AI Voice Screening for Retail Frontline",
    sub: "Shifts, location & communication checks",
  },
  {
    file: "in-ai-voice-candidate-availability.jpg",
    headline: "AI Voice Candidate Availability Screening",
    sub: "Confirm availability, joining date, location & notice",
  },
  {
    file: "in-ai-voice-field-sales-hiring.jpg",
    headline: "AI Voice Hiring for Field Sales Teams",
    sub: "Territory, two-wheeler, language & availability",
  },
  {
    file: "in-ai-voice-inside-sales-hiring.jpg",
    headline: "AI Voice Hiring for Inside Sales & Telecallers",
    sub: "Communication, language & shift availability",
  },
  {
    file: "staffing-agencies.jpg",
    headline: "Voice AI Hiring for Staffing Agencies",
    sub: "Voice agents screen & follow up per client requirement",
  },
  // Solutions
  {
    file: "solutions-candidate-qualification.jpg",
    headline: "AI Candidate Qualification with Voice Screening",
    sub: "Check skills, availability & fit — then shortlist",
  },
  {
    file: "solutions-hr-coordination.jpg",
    headline: "AI HR Coordination with Voice Agents",
    sub: "Hiring, onboarding & check-ins via AI voice",
  },
  {
    file: "solutions-candidate-sourcing.jpg",
    headline: "AI Candidate Sourcing with Voice Outreach",
    sub: "Source → AI voice or WhatsApp outreach",
  },
  {
    file: "solutions-ai-screening.jpg",
    headline: "AI Screening Solutions with Voice Calls",
    sub: "Call, evaluate & shortlist with recruiter review",
  },
  // Solutions audit batch
  {
    file: "solutions-interview-coordination.jpg",
    headline: "AI Interview Coordination & Voice Reminders",
    sub: "Coordinate panels, book interviews & send AI voice reminders",
  },
  {
    file: "solutions-pre-joining-follow-up.jpg",
    headline: "AI Pre-Joining Follow-up Calls",
    sub: "Voice confirmation calls before joining day",
  },
  {
    file: "solutions-day-1-readiness.jpg",
    headline: "Day-1 Readiness: AI Onboarding Document Calls",
    sub: "Voice calls for documents, travel & start-date details",
  },
  {
    file: "solutions-employee-check-ins.jpg",
    headline: "AI New-Hire Check-In Calls (30/60/90 Days)",
    sub: "Feedback, risks & HR handoff from voice check-ins",
  },
  {
    file: "solutions-workforce-feedback.jpg",
    headline: "AI Employee Pulse Surveys by Voice",
    sub: "Short frontline voice pulses summarised for HR",
  },
  {
    file: "capabilities-ai-candidate-screening.jpg",
    headline: "AI Candidate Screening by Voice Call",
    sub: "Role questions, availability, pay, scores & transcripts",
  },
  {
    file: "capabilities-ai-candidate-outreach.jpg",
    headline: "AI Candidate Outreach: Voice, WhatsApp & Email",
    sub: "Timed follow-ups, reply tracking & recruiter handoff",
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
  {
    file: "solutions-global-capability-centers.jpg",
    headline: "AI Hiring for Global Capability Centers",
    sub: "AI sourcing, voice screening & governed GCC workflows",
  },
  {
    file: "solutions-enterprise-hiring.jpg",
    headline: "Enterprise Voice AI for High-Volume Hiring",
    sub: "Multilingual screening, scheduling & onboarding calls",
  },
  // Industries audit batch
  {
    file: "industries-logistics-warehouse.jpg",
    headline: "AI Voice Hiring for Logistics & Warehousing",
    sub: "Hiring calls, warehouse screening & joining follow-ups",
  },
  {
    file: "industries-ecommerce-qsr.jpg",
    headline: "AI Voice Hiring for Quick Commerce & Delivery",
    sub: "Screen partners, confirm joining & engage riders",
  },
  {
    file: "industries-retail-qsr.jpg",
    headline: "AI Voice Hiring for Retail & QSR Teams",
    sub: "Screen, schedule & onboard store staff by voice",
  },
  {
    file: "industries-bpo-customer.jpg",
    headline: "AI Voice Screening for BPO & Support Hiring",
    sub: "Communication tests, shift checks & next steps",
  },
  {
    file: "industries-manufacturing.jpg",
    headline: "AI Voice Hiring for Manufacturing Workforces",
    sub: "Plant hiring, joining coordination & check-ins",
  },
  {
    file: "industries-staffing-recruitment.jpg",
    headline: "AI Staffing Agency Recruitment with Voice Agents",
    sub: "Screen & follow up for every client requirement",
  },
  // Utility + learn + research
  {
    file: "demo-voice.jpg",
    headline: "Book a Huntlo AI Voice Agent Demo",
    sub: "See Hindi, English and regional language screening — start a free trial",
  },
  {
    file: "signup-voice.jpg",
    headline: "Start Your Huntlo Free Trial",
    sub: "AI voice agents for call, screen & follow-up",
  },
  {
    file: "login-voice.jpg",
    headline: "Huntlo Login | AI Voice Agents",
    sub: "Manage voice agents, transcripts & hiring workflows",
  },
  {
    file: "learn-hub.jpg",
    headline: "AI Hiring Knowledge Centre",
    sub: "Voice AI, recruiting agents & agentic hiring guides",
  },
  {
    file: "learn-what-is-agentic-hiring.jpg",
    headline: "What Is Agentic Hiring?",
    sub: "AI agents for screening calls & scheduling",
  },
  {
    file: "learn-what-are-ai-recruiting-agents.jpg",
    headline: "What Are AI Recruiting Agents?",
    sub: "Types, uses, limits & voice screening examples",
  },
  {
    file: "learn-conversation-intelligence.jpg",
    headline: "Conversation Intelligence in Recruitment",
    sub: "Insight from AI voice calls, email & messages",
  },
  {
    file: "learn-ai-hiring-vs-ats.jpg",
    headline: "AI Hiring Platform vs ATS",
    sub: "Key differences — and how the two work together",
  },
  {
    file: "research-hub.jpg",
    headline: "AI Hiring Research & Benchmarks",
    sub: "Voice screening & recruitment benchmarks",
  },
  // Product / engine audit batch
  {
    file: "assessments.jpg",
    headline: "AI Candidate Assessments & Skill Scoring",
    sub: "Role-based tests after an AI voice screen",
  },
  {
    file: "interview.jpg",
    headline: "AI Interview Coordination & Feedback",
    sub: "Voice reminders, panel feedback & decisions",
  },
  {
    file: "people-scout.jpg",
    headline: "People Scout: AI Passive Talent Discovery",
    sub: "Find passive talent → AI voice or WhatsApp",
  },
  {
    file: "vibe-sourcing.jpg",
    headline: "Vibe Sourcing: AI Talent Matching by Fit",
    sub: "Skills, experience & work style → voice outreach",
  },
  {
    file: "candidate-pool.jpg",
    headline: "Candidate Pool Management with AI Voice",
    sub: "Keep talent warm with voice & WhatsApp",
  },
  {
    file: "hiring-workflows.jpg",
    headline: "Hiring Workflows Powered by AI Voice Agents",
    sub: "Screen, schedule & follow up — recruiters approve",
  },
  {
    file: "workflow-orchestration.jpg",
    headline: "Workflow Orchestration for AI Hiring",
    sub: "Multi-step hiring under recruiter rules",
  },
  {
    file: "candidate-orchestration.jpg",
    headline: "Candidate Orchestration Across Hiring",
    sub: "Voice, WhatsApp & email with clear handoffs",
  },
  {
    file: "talent-pipeline.jpg",
    headline: "Talent Pipeline Management with AI Voice",
    sub: "Engage passive candidates until roles open",
  },
  {
    file: "candidate-sourcing.jpg",
    headline: "AI Candidate Sourcing with Instant Voice",
    sub: "Source → trigger AI voice or WhatsApp outreach",
  },
  {
    file: "talent-discovery.jpg",
    headline: "AI Talent Discovery for Passive Candidates",
    sub: "Surface signals → queue for AI voice outreach",
  },
  {
    file: "talent-intelligence.jpg",
    headline: "Talent Intelligence for Smarter Hiring",
    sub: "Transcripts & signals that speed decisions",
  },
  {
    file: "candidate-intelligence.jpg",
    headline: "Candidate Intelligence from Every Voice Call",
    sub: "Skills, availability, intent & red flags",
  },
  {
    file: "candidate-engagement.jpg",
    headline: "AI Candidate Engagement: Voice & WhatsApp",
    sub: "Sequences that reply, follow up & hand off",
  },
  {
    file: "outreach-engine.jpg",
    headline: "AI Outreach Engine: Voice, WhatsApp & Email",
    sub: "Multi-channel sequences with recruiter handoff",
  },
  {
    file: "email-outreach.jpg",
    headline: "Email Outreach That Escalates to Voice",
    sub: "Email first — AI voice when they don’t reply",
  },
  {
    file: "screening-engine.jpg",
    headline: "AI Screening Engine: Voice + Rubric Scoring",
    sub: "Ranked shortlists with transcripts, not CV piles",
  },
  {
    file: "assessment-engine.jpg",
    headline: "AI Assessment Engine for Hiring",
    sub: "Role tests + voice communication checks",
  },
  {
    file: "interview-orchestration.jpg",
    headline: "Interview Orchestration Software",
    sub: "Voice confirmations, panels & structured feedback",
  },
  // SEO audit batch 11–16
  {
    file: "solutions-hr-follow-ups.jpg",
    headline: "AI HR Follow-up Calls",
    sub: "Voice follow-ups for candidates & new hires after offer",
  },
  {
    file: "solutions-concern-identification.jpg",
    headline: "AI Concern Identification in Hiring Calls",
    sub: "Surface candidate questions before recruiters join",
  },
  {
    file: "industries-hub.jpg",
    headline: "AI Voice Hiring for Every Industry",
    sub: "Screen, schedule & follow up across logistics, BPO & retail",
  },
  {
    file: "Resources.jpg",
    headline: "AI Hiring Resources & Guides",
    sub: "Voice agents, agentic hiring & recruitment operations",
  },
  {
    file: "Documentation.jpg",
    headline: "Huntlo Documentation | AI Voice Agents",
    sub: "Integrations, workflows & admin settings",
  },
  {
    file: "contact-voice.jpg",
    headline: "Contact Huntlo | AI Voice Agents",
    sub: "Book a demo or start a free trial",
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
