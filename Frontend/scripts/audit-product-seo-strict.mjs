/**
 * Strict audit against the product SEO batch instructions.
 * Usage: node scripts/audit-product-seo-strict.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const pages = [
  {
    id: "assessments",
    path: "/assessments",
    title: "AI Candidate Assessments & Skill Scoring | Huntlo",
    meta: "Run role-based assessments after an AI voice screen, score candidates on the same rubric and move qualified talent into interviews with clear skill signals.",
    schemaName: "AI Candidate Assessments & Skill Scoring",
    ogFile: "assessments.jpg",
    ogKey: "assessments",
    files: ["app/(marketing)/assessments/page.tsx", "components/marketing/assessments/HeroSection.tsx"],
    notes: ["voice screen", "fluency|communication", "/screening"],
    needLinks: ["/screening", "/ai-voice-recruiter"],
  },
  {
    id: "interview",
    path: "/interview",
    title: "AI Interview Coordination & Feedback | Huntlo",
    meta: "Coordinate interviews, remind candidates by AI voice call, collect structured panel feedback and move hiring decisions forward without chasing anyone.",
    schemaName: "AI Interview Coordination & Feedback",
    ogFile: "interview.jpg",
    ogKey: "interview",
    files: ["app/(marketing)/interview/page.tsx", "components/marketing/interview/Hero.tsx"],
    notes: ["voice reminder|remind|no-show|no show"],
    needLinks: ["/ai-voice-recruiter"],
  },
  {
    id: "people-scout",
    path: "/people-scout",
    title: "People Scout: AI Passive Talent Discovery | Huntlo",
    meta: "People Scout finds passive candidates before they apply, reads talent signals across sources and queues the best fits for AI voice or WhatsApp outreach.",
    schemaName: "People Scout: AI Passive Talent Discovery",
    ogFile: "people-scout.jpg",
    ogKey: "peopleScout",
    files: [
      "lib/peopleScout.ts",
      "app/(marketing)/people-scout/page.tsx",
      "components/landing/people-scout/PeopleScoutHero.tsx",
    ],
    notes: ["passive", "voice|WhatsApp"],
    needLinks: ["/ai-voice-recruiter"],
    noDivergentOgTitle: true,
  },
  {
    id: "vibe-sourcing",
    path: "/vibe-sourcing",
    title: "Vibe Sourcing: AI Talent Matching by Fit | Huntlo",
    meta: "Find candidates whose skills, experience and work style match the role using AI signals, then start outreach with voice or WhatsApp.",
    schemaName: "Vibe Sourcing: AI Talent Matching by Fit",
    ogFile: "vibe-sourcing.jpg",
    ogKey: "vibeSourcing",
    files: [
      "lib/vibeSourcing.ts",
      "app/(marketing)/vibe-sourcing/page.tsx",
      "components/landing/vibe-sourcing/VibeSourcingHero.tsx",
    ],
    notes: ["skills", "experience", "work style"],
    needLinks: ["/ai-voice-recruiter", "/platform/voice-ai"],
  },
  {
    id: "candidate-pool",
    path: "/candidate-pool",
    title: "Candidate Pool Management with AI Voice | Huntlo",
    meta: "Build and manage a living candidate pool. AI voice and WhatsApp outreach keeps talent warm and ready when roles open.",
    schemaName: "Candidate Pool Management with AI Voice",
    ogFile: "candidate-pool.jpg",
    ogKey: "candidatePool",
    files: [
      "app/(marketing)/candidate-pool/page.tsx",
      "components/marketing/candidate-pool/HeroSection.tsx",
    ],
    notes: ["voice", "WhatsApp"],
    needLinks: ["/ai-voice-recruiter"],
  },
  {
    id: "hiring-workflows",
    path: "/hiring-workflows",
    title: "Hiring Workflows Powered by AI Voice Agents | Huntlo",
    meta: "Design hiring workflows where AI voice agents handle screening, scheduling and follow-ups while recruiters approve the decisions.",
    schemaName: "Hiring Workflows Powered by AI Voice Agents",
    ogFile: "hiring-workflows.jpg",
    ogKey: "hiringWorkflows",
    files: [
      "lib/hiringWorkflows.ts",
      "app/(marketing)/hiring-workflows/page.tsx",
      "components/landing/hiring-workflows/HiringWorkflowsHero.tsx",
    ],
    notes: ["voice agent|AI voice", "recruiters approve|approve"],
    needLinks: ["/ai-voice-recruiter", "/screening"],
  },
  {
    id: "workflow-orchestration",
    path: "/workflow-orchestration",
    title: "Workflow Orchestration for AI Hiring | Huntlo",
    meta: "Orchestrate multi-step hiring workflows with AI voice agents, so screening, scheduling and follow-ups run automatically under recruiter rules.",
    schemaName: "Workflow Orchestration for AI Hiring",
    ogFile: "workflow-orchestration.jpg",
    ogKey: "workflowOrchestration",
    files: [
      "lib/workflowOrchestration.ts",
      "app/(marketing)/workflow-orchestration/page.tsx",
      "components/landing/workflow-orchestration/WorkflowOrchestrationHero.tsx",
    ],
    notes: ["voice agent|AI voice", "recruiter rules|recruiters"],
    needLinks: ["/ai-voice-recruiter", "/platform/voice-ai"],
  },
  {
    id: "candidate-orchestration",
    path: "/candidate-orchestration",
    title: "Candidate Orchestration Across the Hiring Journey | Huntlo",
    meta: "Move candidates through every stage with AI voice calls, WhatsApp and email, with clear handoffs to recruiters.",
    schemaName: "Candidate Orchestration Across the Hiring Journey",
    ogFile: "candidate-orchestration.jpg",
    ogKey: "candidateOrchestration",
    files: [
      "lib/candidateOrchestration.ts",
      "app/(marketing)/candidate-orchestration/page.tsx",
      "components/landing/candidate-orchestration/CandidateOrchestrationHero.tsx",
    ],
    notes: ["voice", "WhatsApp", "email", "handoff"],
    needLinks: ["/ai-voice-recruiter"],
  },
  {
    id: "talent-pipeline",
    path: "/talent-pipeline",
    title: "Talent Pipeline Management with AI Voice | Huntlo",
    meta: "Build and maintain a talent pipeline. AI voice outreach keeps passive candidates engaged until the right role appears.",
    schemaName: "Talent Pipeline Management with AI Voice",
    ogFile: "talent-pipeline.jpg",
    ogKey: "talentPipeline",
    files: [
      "lib/talentPipeline.ts",
      "app/(marketing)/talent-pipeline/page.tsx",
      "components/landing/talent-pipeline/TalentPipelineHero.tsx",
    ],
    notes: ["voice", "passive"],
    needLinks: ["/ai-voice-recruiter"],
  },
  {
    id: "candidate-sourcing",
    path: "/candidate-sourcing",
    title: "AI Candidate Sourcing with Instant Voice Outreach | Huntlo",
    meta: "Source candidates across platforms and immediately trigger AI voice or WhatsApp outreach so interest is confirmed before a recruiter steps in.",
    schemaName: "AI Candidate Sourcing with Instant Voice Outreach",
    ogFile: "candidate-sourcing.jpg",
    ogKey: "candidateSourcing",
    files: [
      "lib/candidateSourcing.ts",
      "app/(marketing)/candidate-sourcing/page.tsx",
      "components/landing/candidate-sourcing/CandidateSourcingHero.tsx",
    ],
    notes: ["instant|immediately|trigger", "/platform/ai-sourcing"],
    needLinks: ["/ai-voice-recruiter", "/platform/ai-sourcing"],
  },
  {
    id: "talent-discovery",
    path: "/talent-discovery",
    title: "AI Talent Discovery for Passive Candidates | Huntlo",
    meta: "Discover passive talent before they apply. Huntlo surfaces signals and queues the best matches for AI voice outreach.",
    schemaName: "AI Talent Discovery for Passive Candidates",
    ogFile: "talent-discovery.jpg",
    ogKey: "talentDiscovery",
    files: [
      "lib/talentDiscovery.ts",
      "app/(marketing)/talent-discovery/page.tsx",
      "components/landing/talent-discovery/TalentDiscoveryHero.tsx",
    ],
    notes: ["passive", "voice"],
    needLinks: ["/ai-voice-recruiter"],
  },
  {
    id: "talent-intelligence",
    path: "/talent-intelligence",
    title: "Talent Intelligence for Smarter Hiring Decisions | Huntlo",
    meta: "Turn candidate data, call transcripts and engagement signals into talent intelligence that helps recruiters decide faster.",
    schemaName: "Talent Intelligence for Smarter Hiring Decisions",
    ogFile: "talent-intelligence.jpg",
    ogKey: "talentIntelligence",
    files: [
      "lib/talentIntelligence.ts",
      "app/(marketing)/talent-intelligence/page.tsx",
      "components/landing/talent-intelligence/TalentIntelligenceHero.tsx",
    ],
    notes: ["transcript", "voice|call"],
    needLinks: ["/ai-voice-recruiter", "/screening"],
  },
  {
    id: "candidate-intelligence",
    path: "/candidate-intelligence",
    title: "Candidate Intelligence from Every Voice Call | Huntlo",
    meta: "Every AI voice call and interaction becomes structured candidate intelligence: skills, availability, intent and red flags.",
    schemaName: "Candidate Intelligence from Every Voice Call",
    ogFile: "candidate-intelligence.jpg",
    ogKey: "candidateIntelligence",
    files: [
      "lib/candidateIntelligence.ts",
      "app/(marketing)/candidate-intelligence/page.tsx",
      "components/landing/candidate-intelligence/CandidateIntelligenceHero.tsx",
    ],
    notes: ["voice call", "skills|availability|intent|red flag"],
    needLinks: ["/ai-voice-recruiter", "/screening"],
  },
  {
    id: "candidate-engagement",
    path: "/candidate-engagement",
    title: "AI Candidate Engagement with Voice & WhatsApp | Huntlo",
    meta: "Keep candidates engaged with AI voice calls, WhatsApp and email sequences that reply, follow up and hand off to recruiters.",
    schemaName: "AI Candidate Engagement with Voice & WhatsApp",
    ogFile: "candidate-engagement.jpg",
    ogKey: "candidateEngagement",
    files: [
      "lib/candidateEngagement.ts",
      "app/(marketing)/candidate-engagement/page.tsx",
      "components/landing/candidate-engagement/CandidateEngagementHero.tsx",
    ],
    notes: ["voice", "WhatsApp", "email"],
    needLinks: ["/ai-voice-recruiter"],
  },
  {
    id: "outreach-engine",
    path: "/outreach-engine",
    title: "AI Outreach Engine: Voice, WhatsApp & Email | Huntlo",
    meta: "Run multi-channel outreach at scale. AI voice, WhatsApp and email sequences with reply handling and recruiter handoff.",
    schemaName: "AI Outreach Engine: Voice, WhatsApp & Email",
    ogFile: "outreach-engine.jpg",
    ogKey: "outreachEngine",
    files: [
      "lib/outreachEngine.ts",
      "app/(marketing)/outreach-engine/page.tsx",
      "components/landing/outreach-engine/OutreachEngineHero.tsx",
    ],
    notes: ["voice", "WhatsApp", "email", "handoff"],
    needLinks: ["/ai-voice-recruiter"],
  },
  {
    id: "email-outreach",
    path: "/email-outreach",
    title: "Email Outreach That Escalates to Voice | Huntlo",
    meta: "Send email sequences that automatically escalate to AI voice calls when candidates don’t reply, so no one falls through.",
    schemaName: "Email Outreach That Escalates to Voice",
    ogFile: "email-outreach.jpg",
    ogKey: "emailOutreach",
    files: [
      "lib/emailOutreach.ts",
      "app/(marketing)/email-outreach/page.tsx",
      "components/landing/email-outreach/EmailOutreachHero.tsx",
    ],
    notes: ["escalat", "voice"],
    needLinks: ["/ai-voice-recruiter", "/platform/voice-ai"],
  },
  {
    id: "screening-engine",
    path: "/screening-engine",
    title: "AI Screening Engine: Voice + Rubric Scoring | Huntlo",
    meta: "Screen every applicant with AI voice calls and rubric-based scoring, so recruiters review a ranked shortlist with transcripts, not a pile of CVs.",
    schemaName: "AI Screening Engine: Voice + Rubric Scoring",
    ogFile: "screening-engine.jpg",
    ogKey: "screeningEngine",
    files: [
      "lib/screeningEngine.ts",
      "app/(marketing)/screening-engine/page.tsx",
      "components/landing/screening-engine/ScreeningEngineHero.tsx",
    ],
    notes: ["rubric", "transcript"],
    needLinks: ["/screening", "/ai-voice-recruiter", "/platform/voice-ai"],
  },
  {
    id: "assessment-engine",
    path: "/assessment-engine",
    title: "AI Assessment Engine for Hiring | Huntlo",
    meta: "Measure job capability with role-based tests and voice-based communication checks, scored automatically and attached to each candidate's profile.",
    schemaName: "AI Assessment Engine for Hiring",
    ogFile: "assessment-engine.jpg",
    ogKey: "assessmentEngine",
    files: [
      "lib/assessmentEngine.ts",
      "app/(marketing)/assessment-engine/page.tsx",
      "components/landing/assessment-engine/AssessmentEngineHero.tsx",
    ],
    notes: ["voice-based|fluency|communication"],
    needLinks: ["/screening", "/assessments", "/platform/voice-ai"],
  },
  {
    id: "interview-orchestration",
    path: "/interview-orchestration",
    title: "Interview Orchestration Software | Huntlo",
    meta: "Orchestrate every interview step: AI voice confirmations, reminders, panel coordination and structured feedback that turns interviews into decisions.",
    schemaName: "Interview Orchestration Software",
    ogFile: "interview-orchestration.jpg",
    ogKey: "interviewOrchestration",
    files: [
      "lib/interviewOrchestration.ts",
      "app/(marketing)/interview-orchestration/page.tsx",
      "components/landing/interview-orchestration/InterviewOrchestrationHero.tsx",
    ],
    notes: ["confirmation|reminder", "panel|feedback"],
    needLinks: ["/ai-voice-recruiter", "/platform/voice-ai"],
  },
];

function read(rel) {
  const p = path.join(root, rel);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : `<<MISSING:${rel}>>`;
}

function norm(s) {
  return s.replace(/[\u2018\u2019]/g, "'");
}

function hasAny(hay, pattern) {
  return new RegExp(pattern, "i").test(hay);
}

let failed = 0;
const issues = [];

for (const page of pages) {
  const pageFile = `app/(marketing)/${page.id}/page.tsx`;
  const allFiles = [...new Set([...page.files, pageFile])];
  const hay = allFiles.map(read).join("\n");
  const nHay = norm(hay);
  const pageOnly = read(pageFile);
  const heroFile = allFiles.find((f) => /Hero|HeroSection/.test(f));
  const hero = heroFile ? read(heroFile) : "";

  const checks = [];
  const push = (ok, msg) => {
    checks.push({ ok, msg });
    if (!ok) {
      failed += 1;
      issues.push(`${page.id}: ${msg}`);
    }
  };

  push(nHay.includes(norm(page.title)), `exact title missing`);
  push(nHay.includes(norm(page.meta)), `exact meta missing`);
  push(pageOnly.includes("voiceProductGraphJsonLd"), `missing voiceProductGraphJsonLd`);
  push(pageOnly.includes("schemaDisplayName") || hay.includes(page.schemaName), `schemaDisplayName/schema name wiring`);
  push(/path:\s*[`'"]/.test(hay) || hay.includes(`path: "${page.path}"`) || hay.includes(`path: '${page.path}'`) || hay.includes(`PATH = "${page.path}"`) || hay.includes(`_PATH = "${page.path}"`), `canonical path wiring`);
  push(hay.includes(`OG_IMAGES.${page.ogKey}`), `OG_IMAGES.${page.ogKey} not used`);
  push(/ogImageAlt\s*:/.test(hay), `ogImageAlt missing`);
  push(!/ogTitle\s*:/.test(hay), `divergent ogTitle still present`);
  push(!/ogDescription\s*:/.test(hay), `divergent ogDescription still present`);
  push(!pageOnly.includes("webPageJsonLd"), `still using webPageJsonLd`);
  push(fs.existsSync(path.join(root, "public/og_image", page.ogFile)), `OG file missing public/og_image/${page.ogFile}`);

  // Meta length soft check (<=165 to allow slight audit variance; Google ~160)
  push(page.meta.length <= 165, `meta length ${page.meta.length}`);

  for (const note of page.notes || []) {
    push(hasAny(hero || hay, note), `note not reflected in hero/copy: ${note}`);
  }
  for (const link of page.needLinks || []) {
    push((hero || hay).includes(`href="${link}"`) || (hero || hay).includes(`href={'${link}'}`), `missing cross-link ${link}`);
  }
}

console.log(issues.length ? `ISSUES (${issues.length}):\n` + issues.map((i) => `- ${i}`).join("\n") : "No issues found.");
console.log(failed === 0 ? "\nSTRICT AUDIT PASSED" : `\nSTRICT AUDIT FAILED (${failed})`);
process.exit(failed === 0 ? 0 : 1);
