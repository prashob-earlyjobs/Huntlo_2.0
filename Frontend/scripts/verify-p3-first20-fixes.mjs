import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const checks = [
  {
    id: "assessments",
    files: ["app/(marketing)/assessments/page.tsx"],
    title: "AI Candidate Assessments & Skill Scoring | Huntlo",
    meta: "Run role-based assessments after an AI voice screen, score candidates on the same rubric and move qualified talent into interviews with clear skill signals.",
    jsonLd: true,
  },
  {
    id: "interview",
    files: ["app/(marketing)/interview/page.tsx"],
    title: "AI Interview Coordination & Feedback | Huntlo",
    meta: "Coordinate interviews, remind candidates by AI voice call, collect structured panel feedback and move hiring decisions forward without chasing anyone.",
    jsonLd: true,
  },
  {
    id: "people-scout",
    files: ["lib/peopleScout.ts", "app/(marketing)/people-scout/page.tsx"],
    title: "People Scout: AI Passive Talent Discovery | Huntlo",
    meta: "People Scout finds passive candidates before they apply, reads talent signals across sources and queues the best fits for AI voice or WhatsApp outreach.",
    jsonLd: true,
  },
  {
    id: "vibe-sourcing",
    files: [
      "lib/vibeSourcing.ts",
      "app/(marketing)/vibe-sourcing/page.tsx",
      "lib/capabilityPages.ts",
      "app/(marketing)/capabilities/[slug]/page.tsx",
    ],
    title: "Vibe Sourcing: Intent-Driven Candidate Search | Huntlo",
    meta: "Describe who would succeed in the role in plain words. Vibe Sourcing turns hiring intent into ranked candidates, ready for AI voice screening.",
    jsonLd: true,
    extra: [
      ['canonical: "https://www.huntlo.ai/vibe-sourcing"', "lib/capabilityPages.ts"],
      ["page.seo.canonical || url", "app/(marketing)/capabilities/[slug]/page.tsx"],
    ],
  },
  {
    id: "candidate-pool",
    files: ["app/(marketing)/candidate-pool/page.tsx"],
    title: "Candidate Pool & Talent Pipelines | Huntlo",
    meta: "Save candidates from sourcing, organise them into pipelines and re-engage the whole pool with AI voice calls, WhatsApp or email in one click.",
    jsonLd: true,
  },
  {
    id: "hiring-workflows",
    files: ["lib/hiringWorkflows.ts", "app/(marketing)/hiring-workflows/page.tsx"],
    title: "Hiring Workflow Automation with Voice Agents | Huntlo",
    meta: "Automate hiring workflows end to end: AI voice screening, scheduling, reminders and follow-ups trigger each other so no candidate stalls between steps.",
    jsonLd: true,
  },
  {
    id: "workflow-orchestration",
    files: ["lib/workflowOrchestration.ts", "app/(marketing)/workflow-orchestration/page.tsx"],
    title: "Recruiting Workflow Orchestration | Huntlo",
    meta: "Orchestrate recruiting steps so each one triggers the next: AI calls, reminders, approvals and handoffs run on rules, with recruiters in control.",
    jsonLd: true,
  },
  {
    id: "candidate-orchestration",
    files: ["lib/candidateOrchestration.ts", "app/(marketing)/candidate-orchestration/page.tsx"],
    title: "Candidate Experience Automation via Voice | Huntlo",
    meta: "Give every candidate a fast reply and a clear next step: AI voice calls, updates and reminders keep candidates informed from application to joining.",
    jsonLd: true,
  },
  {
    id: "talent-pipeline",
    files: ["lib/talentPipeline.ts", "app/(marketing)/talent-pipeline/page.tsx"],
    title: "Talent Pipeline Management & Re-Engagement | Huntlo",
    meta: "Build talent pipelines that stay warm: organise past applicants and re-engage them with AI voice calls and WhatsApp when the next role opens.",
    jsonLd: true,
  },
  {
    id: "candidate-sourcing",
    files: ["lib/candidateSourcing.ts", "app/(marketing)/candidate-sourcing/page.tsx"],
    title: "Candidate Sourcing Software with AI Outreach | Huntlo",
    meta: "Source candidates across job boards, databases and the web, then let AI voice and WhatsApp outreach confirm interest before a recruiter steps in.",
    jsonLd: true,
  },
  {
    id: "talent-discovery",
    files: ["lib/talentDiscovery.ts", "app/(marketing)/talent-discovery/page.tsx"],
    title: "AI Talent Discovery for Recruiters | Huntlo",
    meta: "Discover candidates by skills, intent and career signals, not just keywords, then queue them for AI voice screening in one step.",
    jsonLd: true,
  },
  {
    id: "talent-intelligence",
    files: ["lib/talentIntelligence.ts", "app/(marketing)/talent-intelligence/page.tsx"],
    title: "Talent Intelligence Platform for Hiring | Huntlo",
    meta: "Turn candidate data, call transcripts and pipeline signals into talent intelligence your recruiters can act on, from shortlist to joining.",
    jsonLd: true,
  },
  {
    id: "candidate-intelligence",
    files: [
      "lib/candidateIntelligence.ts",
      "app/(marketing)/candidate-intelligence/page.tsx",
      "components/landing/candidate-intelligence/CandidateIntelligenceHero.tsx",
    ],
    title: "Candidate Intelligence Beyond the Resume | Huntlo",
    meta: "See each candidate's skills, availability, intent and conversation history in one profile, built from AI voice calls, replies and screening answers.",
    jsonLd: true,
    extra: [
      [
        'href="/learn/what-is-candidate-intelligence"',
        "components/landing/candidate-intelligence/CandidateIntelligenceHero.tsx",
      ],
    ],
  },
  {
    id: "candidate-engagement",
    files: ["lib/candidateEngagement.ts", "app/(marketing)/candidate-engagement/page.tsx"],
    title: "Candidate Engagement Software with AI Calls | Huntlo",
    meta: "Engage candidates with timely AI voice calls, WhatsApp nudges and updates that reduce drop-offs between application, interview and joining.",
    jsonLd: true,
  },
  {
    id: "outreach-engine",
    files: ["lib/outreachEngine.ts", "app/(marketing)/outreach-engine/page.tsx"],
    title: "Recruiting Outreach Engine: Voice, WhatsApp, Email | Huntlo",
    meta: "Start more candidate conversations with personalised AI voice calls, WhatsApp and email sequences that adapt to replies and stop when a recruiter takes over.",
    jsonLd: true,
  },
  {
    id: "email-outreach",
    files: ["lib/emailOutreach.ts", "app/(marketing)/email-outreach/page.tsx"],
    title: "Recruiting Email Outreach Automation | Huntlo",
    meta: "Send personalised recruiting email sequences that follow up on their own, track replies and escalate interested candidates to an AI voice call or recruiter.",
    jsonLd: true,
  },
  {
    id: "screening-engine",
    files: ["lib/screeningEngine.ts", "app/(marketing)/screening-engine/page.tsx"],
    title: "AI Screening Engine: Voice + Rubric Scoring | Huntlo",
    meta: "Screen every applicant with AI voice calls and rubric-based scoring, so recruiters review a ranked shortlist with transcripts, not a pile of CVs.",
    jsonLd: true,
  },
  {
    id: "assessment-engine",
    files: ["lib/assessmentEngine.ts", "app/(marketing)/assessment-engine/page.tsx"],
    title: "AI Assessment Engine for Hiring | Huntlo",
    meta: "Measure job capability with role-based tests and voice-based communication checks, scored automatically and attached to each candidate's profile.",
    jsonLd: true,
  },
  {
    id: "interview-orchestration",
    files: ["lib/interviewOrchestration.ts", "app/(marketing)/interview-orchestration/page.tsx"],
    title: "Interview Orchestration Software | Huntlo",
    meta: "Orchestrate every interview step: AI voice confirmations, reminders, panel coordination and structured feedback that turns interviews into decisions.",
    jsonLd: true,
  },
  {
    id: "ai-sourcing-agent",
    files: ["lib/aiSourcingAgent.ts", "app/(marketing)/ai-sourcing-agent/page.tsx"],
    title: "AI Sourcing Agent for Recruiters | Huntlo",
    meta: "An AI sourcing agent that searches continuously, ranks candidates against your role and passes the best ones to AI voice outreach automatically.",
    jsonLd: true,
  },
];

let failed = 0;
for (const item of checks) {
  const blobs = item.files.map((f) => fs.readFileSync(path.join(root, f), "utf8"));
  const joined = blobs.join("\n");
  const titleOk = joined.includes(item.title);
  const metaOk = joined.includes(item.meta);
  const lengthOk = item.title.length <= 60 && item.meta.length <= 160;
  const jsonLdOk =
    !item.jsonLd ||
    joined.includes("voiceProductGraphJsonLd") ||
    joined.includes("JsonLd");
  let extraOk = true;
  const extraFails = [];
  for (const [needle, file] of item.extra || []) {
    const text = fs.readFileSync(path.join(root, file), "utf8");
    if (!text.includes(needle)) {
      extraOk = false;
      extraFails.push(needle);
    }
  }
  const ok = titleOk && metaOk && lengthOk && jsonLdOk && extraOk;
  if (!ok) failed += 1;
  console.log(
    `${ok ? "OK" : "FAIL"} ${item.id} | title ${item.title.length}/60=${titleOk} | meta ${item.meta.length}/160=${metaOk} | jsonLd=${jsonLdOk} | extra=${extraOk}${extraFails.length ? " missing:" + extraFails.join("|") : ""}`,
  );
}

process.exit(failed ? 1 : 0);
