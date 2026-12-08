import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const expected = [
  ["assessments", "app/(marketing)/assessments/page.tsx", "AI Candidate Assessments & Skill Scoring | Huntlo", "Run role-based assessments after an AI voice screen, score candidates on the same rubric and move qualified talent into interviews with clear skill signals."],
  ["interview", "app/(marketing)/interview/page.tsx", "AI Interview Coordination & Feedback | Huntlo", "Coordinate interviews, remind candidates by AI voice call, collect structured panel feedback and move hiring decisions forward without chasing anyone."],
  ["people-scout", "lib/peopleScout.ts", "People Scout: AI Passive Talent Discovery | Huntlo", "People Scout finds passive candidates before they apply, reads talent signals across sources and queues the best fits for AI voice or WhatsApp outreach."],
  ["vibe-sourcing", "lib/vibeSourcing.ts", "Vibe Sourcing: AI Talent Matching by Fit | Huntlo", "Find candidates whose skills, experience and work style match the role using AI signals, then start outreach with voice or WhatsApp."],
  ["candidate-pool", "app/(marketing)/candidate-pool/page.tsx", "Candidate Pool Management with AI Voice | Huntlo", "Build and manage a living candidate pool. AI voice and WhatsApp outreach keeps talent warm and ready when roles open."],
  ["hiring-workflows", "lib/hiringWorkflows.ts", "Hiring Workflows Powered by AI Voice Agents | Huntlo", "Design hiring workflows where AI voice agents handle screening, scheduling and follow-ups while recruiters approve the decisions."],
  ["workflow-orchestration", "lib/workflowOrchestration.ts", "Workflow Orchestration for AI Hiring | Huntlo", "Orchestrate multi-step hiring workflows with AI voice agents, so screening, scheduling and follow-ups run automatically under recruiter rules."],
  ["candidate-orchestration", "lib/candidateOrchestration.ts", "Candidate Orchestration Across the Hiring Journey | Huntlo", "Move candidates through every stage with AI voice calls, WhatsApp and email, with clear handoffs to recruiters."],
  ["talent-pipeline", "lib/talentPipeline.ts", "Talent Pipeline Management with AI Voice | Huntlo", "Build and maintain a talent pipeline. AI voice outreach keeps passive candidates engaged until the right role appears."],
  ["candidate-sourcing", "lib/candidateSourcing.ts", "AI Candidate Sourcing with Instant Voice Outreach | Huntlo", "Source candidates across platforms and immediately trigger AI voice or WhatsApp outreach so interest is confirmed before a recruiter steps in."],
  ["talent-discovery", "lib/talentDiscovery.ts", "AI Talent Discovery for Passive Candidates | Huntlo", "Discover passive talent before they apply. Huntlo surfaces signals and queues the best matches for AI voice outreach."],
  ["talent-intelligence", "lib/talentIntelligence.ts", "Talent Intelligence for Smarter Hiring Decisions | Huntlo", "Turn candidate data, call transcripts and engagement signals into talent intelligence that helps recruiters decide faster."],
  ["candidate-intelligence", "lib/candidateIntelligence.ts", "Candidate Intelligence from Every Voice Call | Huntlo", "Every AI voice call and interaction becomes structured candidate intelligence: skills, availability, intent and red flags."],
  ["candidate-engagement", "lib/candidateEngagement.ts", "AI Candidate Engagement with Voice & WhatsApp | Huntlo", "Keep candidates engaged with AI voice calls, WhatsApp and email sequences that reply, follow up and hand off to recruiters."],
  ["outreach-engine", "lib/outreachEngine.ts", "AI Outreach Engine: Voice, WhatsApp & Email | Huntlo", "Run multi-channel outreach at scale. AI voice, WhatsApp and email sequences with reply handling and recruiter handoff."],
  ["email-outreach", "lib/emailOutreach.ts", "Email Outreach That Escalates to Voice | Huntlo", "Send email sequences that automatically escalate to AI voice calls when candidates don’t reply, so no one falls through."],
  ["screening-engine", "lib/screeningEngine.ts", "AI Screening Engine: Voice + Rubric Scoring | Huntlo", "Screen every applicant with AI voice calls and rubric-based scoring, so recruiters review a ranked shortlist with transcripts, not a pile of CVs."],
  ["assessment-engine", "lib/assessmentEngine.ts", "AI Assessment Engine for Hiring | Huntlo", "Measure job capability with role-based tests and voice-based communication checks, scored automatically and attached to each candidate's profile."],
  ["interview-orchestration", "lib/interviewOrchestration.ts", "Interview Orchestration Software | Huntlo", "Orchestrate every interview step: AI voice confirmations, reminders, panel coordination and structured feedback that turns interviews into decisions."],
];

function extract(src) {
  const seo = src.match(/title:\s*"([^"]+)"[\s\S]*?description:\s*\n?\s*"([^"]+)"/);
  if (seo) return [seo[1], seo[2]];
  const t = src.match(/const title = "([^"]+)"/);
  const d = src.match(/const description =\s*\n?\s*"([^"]+)"/);
  return [t?.[1], d?.[1]];
}

function normApos(s) {
  return s.replace(/[\u2018\u2019]/g, "'");
}

let fail = 0;
for (const [id, file, title, meta] of expected) {
  const src = fs.readFileSync(path.join(root, file), "utf8");
  const [gotTitle, gotMeta] = extract(src);
  const titleOk = gotTitle === title;
  const metaOk = normApos(gotMeta || "") === normApos(meta);
  const exactMeta = gotMeta === meta;
  if (!titleOk || !metaOk) {
    fail += 1;
    console.log("FAIL", id);
    console.log("  titleOk", titleOk, JSON.stringify(gotTitle));
    console.log("  metaOk", metaOk, JSON.stringify(gotMeta));
  } else if (!exactMeta) {
    console.log("APOS_ONLY", id, "got code", [...gotMeta].map((c) => c.charCodeAt(0)).filter((c, i) => c !== meta.charCodeAt(i)));
    // find apos diffs
    for (let i = 0; i < Math.max(gotMeta.length, meta.length); i++) {
      if (gotMeta[i] !== meta[i]) {
        console.log("  char", i, "got", gotMeta.charCodeAt(i), "exp", meta.charCodeAt(i));
      }
    }
  } else {
    console.log("EXACT", id);
  }
}
process.exit(fail ? 1 : 0);
