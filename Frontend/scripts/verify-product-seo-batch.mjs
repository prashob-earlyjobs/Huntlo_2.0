/**
 * Verifies Best Title / Best Meta for the product/engine SEO audit batch.
 * Usage: node scripts/verify-product-seo-batch.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const expected = [
  {
    id: "assessments",
    files: ["app/(marketing)/assessments/page.tsx"],
    title: "AI Candidate Assessments & Skill Scoring | Huntlo",
    meta: "Run role-based assessments after an AI voice screen, score candidates on the same rubric and move qualified talent into interviews with clear skill signals.",
    og: "og_image/assessments.jpg",
  },
  {
    id: "interview",
    files: ["app/(marketing)/interview/page.tsx"],
    title: "AI Interview Coordination & Feedback | Huntlo",
    meta: "Coordinate interviews, remind candidates by AI voice call, collect structured panel feedback and move hiring decisions forward without chasing anyone.",
    og: "og_image/interview.jpg",
  },
  {
    id: "people-scout",
    files: ["lib/peopleScout.ts"],
    title: "People Scout: AI Passive Talent Discovery | Huntlo",
    meta: "People Scout finds passive candidates before they apply, reads talent signals across sources and queues the best fits for AI voice or WhatsApp outreach.",
    og: "og_image/people-scout.jpg",
  },
  {
    id: "vibe-sourcing",
    files: ["lib/vibeSourcing.ts"],
    title: "Vibe Sourcing: AI Talent Matching by Fit | Huntlo",
    meta: "Find candidates whose skills, experience and work style match the role using AI signals, then start outreach with voice or WhatsApp.",
    og: "og_image/vibe-sourcing.jpg",
  },
  {
    id: "candidate-pool",
    files: ["app/(marketing)/candidate-pool/page.tsx"],
    title: "Candidate Pool Management with AI Voice | Huntlo",
    meta: "Build and manage a living candidate pool. AI voice and WhatsApp outreach keeps talent warm and ready when roles open.",
    og: "og_image/candidate-pool.jpg",
  },
  {
    id: "hiring-workflows",
    files: ["lib/hiringWorkflows.ts"],
    title: "Hiring Workflows Powered by AI Voice Agents | Huntlo",
    meta: "Design hiring workflows where AI voice agents handle screening, scheduling and follow-ups while recruiters approve the decisions.",
    og: "og_image/hiring-workflows.jpg",
  },
  {
    id: "workflow-orchestration",
    files: ["lib/workflowOrchestration.ts"],
    title: "Workflow Orchestration for AI Hiring | Huntlo",
    meta: "Orchestrate multi-step hiring workflows with AI voice agents, so screening, scheduling and follow-ups run automatically under recruiter rules.",
    og: "og_image/workflow-orchestration.jpg",
  },
  {
    id: "candidate-orchestration",
    files: ["lib/candidateOrchestration.ts"],
    title: "Candidate Orchestration Across the Hiring Journey | Huntlo",
    meta: "Move candidates through every stage with AI voice calls, WhatsApp and email, with clear handoffs to recruiters.",
    og: "og_image/candidate-orchestration.jpg",
  },
  {
    id: "talent-pipeline",
    files: ["lib/talentPipeline.ts"],
    title: "Talent Pipeline Management with AI Voice | Huntlo",
    meta: "Build and maintain a talent pipeline. AI voice outreach keeps passive candidates engaged until the right role appears.",
    og: "og_image/talent-pipeline.jpg",
  },
  {
    id: "candidate-sourcing",
    files: ["lib/candidateSourcing.ts"],
    title: "AI Candidate Sourcing with Instant Voice Outreach | Huntlo",
    meta: "Source candidates across platforms and immediately trigger AI voice or WhatsApp outreach so interest is confirmed before a recruiter steps in.",
    og: "og_image/candidate-sourcing.jpg",
  },
  {
    id: "talent-discovery",
    files: ["lib/talentDiscovery.ts"],
    title: "AI Talent Discovery for Passive Candidates | Huntlo",
    meta: "Discover passive talent before they apply. Huntlo surfaces signals and queues the best matches for AI voice outreach.",
    og: "og_image/talent-discovery.jpg",
  },
  {
    id: "talent-intelligence",
    files: ["lib/talentIntelligence.ts"],
    title: "Talent Intelligence for Smarter Hiring Decisions | Huntlo",
    meta: "Turn candidate data, call transcripts and engagement signals into talent intelligence that helps recruiters decide faster.",
    og: "og_image/talent-intelligence.jpg",
  },
  {
    id: "candidate-intelligence",
    files: ["lib/candidateIntelligence.ts"],
    title: "Candidate Intelligence from Every Voice Call | Huntlo",
    meta: "Every AI voice call and interaction becomes structured candidate intelligence: skills, availability, intent and red flags.",
    og: "og_image/candidate-intelligence.jpg",
  },
  {
    id: "candidate-engagement",
    files: ["lib/candidateEngagement.ts"],
    title: "AI Candidate Engagement with Voice & WhatsApp | Huntlo",
    meta: "Keep candidates engaged with AI voice calls, WhatsApp and email sequences that reply, follow up and hand off to recruiters.",
    og: "og_image/candidate-engagement.jpg",
  },
  {
    id: "outreach-engine",
    files: ["lib/outreachEngine.ts"],
    title: "AI Outreach Engine: Voice, WhatsApp & Email | Huntlo",
    meta: "Run multi-channel outreach at scale. AI voice, WhatsApp and email sequences with reply handling and recruiter handoff.",
    og: "og_image/outreach-engine.jpg",
  },
  {
    id: "email-outreach",
    files: ["lib/emailOutreach.ts"],
    title: "Email Outreach That Escalates to Voice | Huntlo",
    meta: "Send email sequences that automatically escalate to AI voice calls when candidates don’t reply, so no one falls through.",
    og: "og_image/email-outreach.jpg",
  },
  {
    id: "screening-engine",
    files: ["lib/screeningEngine.ts"],
    title: "AI Screening Engine: Voice + Rubric Scoring | Huntlo",
    meta: "Screen every applicant with AI voice calls and rubric-based scoring, so recruiters review a ranked shortlist with transcripts, not a pile of CVs.",
    og: "og_image/screening-engine.jpg",
  },
  {
    id: "assessment-engine",
    files: ["lib/assessmentEngine.ts"],
    title: "AI Assessment Engine for Hiring | Huntlo",
    meta: "Measure job capability with role-based tests and voice-based communication checks, scored automatically and attached to each candidate's profile.",
    og: "og_image/assessment-engine.jpg",
  },
  {
    id: "interview-orchestration",
    files: ["lib/interviewOrchestration.ts"],
    title: "Interview Orchestration Software | Huntlo",
    meta: "Orchestrate every interview step: AI voice confirmations, reminders, panel coordination and structured feedback that turns interviews into decisions.",
    og: "og_image/interview-orchestration.jpg",
  },
];

function read(rel) {
  const p = path.join(root, rel);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
}

function normalizeApostrophes(s) {
  return s.replace(/[\u2018\u2019]/g, "'");
}

let failed = 0;
for (const row of expected) {
  const pageFiles = [
    ...row.files,
    `app/(marketing)/${row.id}/page.tsx`,
  ];
  const haystack = [...new Set(pageFiles)].map(read).join("\n");
  const norm = normalizeApostrophes(haystack);
  const titleOk = haystack.includes(row.title);
  const metaOk =
    haystack.includes(row.meta) ||
    norm.includes(normalizeApostrophes(row.meta));
  const jsonLdOk = haystack.includes("voiceProductGraphJsonLd");
  const ogExists = fs.existsSync(path.join(root, "public", row.og));
  const metaLen = row.meta.length;
  const titleLen = row.title.length;
  const status =
    titleOk && metaOk && jsonLdOk && ogExists && metaLen <= 165
      ? "OK"
      : "FAIL";
  if (status === "FAIL") failed += 1;
  console.log(
    `${status} ${row.id} | title=${titleOk} (${titleLen}) meta=${metaOk} (${metaLen}) jsonLd=${jsonLdOk} og=${ogExists}`,
  );
  if (!titleOk) console.log(`  missing title`);
  if (!metaOk) console.log(`  missing meta`);
  if (!jsonLdOk) console.log(`  missing voiceProductGraphJsonLd`);
  if (!ogExists) console.log(`  missing OG file public/${row.og}`);
  if (metaLen > 165) console.log(`  meta too long: ${metaLen}`);
}

console.log(failed === 0 ? "\nAll checks passed." : `\n${failed} page(s) failed.`);
process.exit(failed === 0 ? 0 : 1);
