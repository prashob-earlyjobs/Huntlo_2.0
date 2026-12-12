import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const checks = [
  {
    id: "21-ai-outreach-agent",
    files: ["lib/aiOutreachAgent.ts", "app/(marketing)/ai-outreach-agent/page.tsx"],
    title: "AI Outreach Agent for Candidate Calls & Messages | Huntlo",
    meta: "An AI outreach agent that calls, messages and follows up with candidates in context, adapts to replies and books the next step without recruiter chasing.",
    jsonLd: ["voiceProductGraphJsonLd"],
  },
  {
    id: "22-workflow-orchestration",
    files: [
      "lib/aiRecruitingWorkflowOrchestration.ts",
      "app/(marketing)/us/ai-recruiting-workflow-orchestration/page.tsx",
    ],
    title: "AI Recruiting Workflow Orchestration Software | Huntlo",
    meta: "Orchestrate recruiting workflows so each stage triggers the next: AI calls, candidate replies, approvals and handoffs move without manual reminders.",
    jsonLd: ["voiceServiceGraphJsonLd"],
    extra: [['areaServed: "United States"', "app/(marketing)/us/ai-recruiting-workflow-orchestration/page.tsx"]],
  },
  {
    id: "23-rpo",
    files: [
      "lib/aiRecruitmentAutomationRpo.ts",
      "app/(marketing)/us/ai-recruitment-automation-rpo/page.tsx",
      "components/landing/ai-recruitment-automation-rpo/AiRecruitmentAutomationRpoHero.tsx",
    ],
    title: "AI Recruitment Automation for RPO Providers | Huntlo",
    meta: "Run consistent screening calls, follow-ups and scheduling across every RPO client program with AI voice agents and per-client workflows.",
    jsonLd: ["voiceServiceGraphJsonLd"],
    extra: [
      ['href: "/solutions/rpo"', "lib/aiRecruitmentAutomationRpo.ts"],
      ['href="/solutions/rpo"', "components/landing/ai-recruitment-automation-rpo/AiRecruitmentAutomationRpoHero.tsx"],
    ],
  },
  {
    id: "24-multi-location",
    files: [
      "lib/aiRecruitingAutomationMultiLocation.ts",
      "app/(marketing)/us/ai-recruiting-automation-multi-location/page.tsx",
    ],
    title: "AI Recruiting Automation for Multi-Location Hiring | Huntlo",
    meta: "Hire across stores, sites and branches from one system: AI voice screening, location matching and scheduling with local manager visibility.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "25-healthcare",
    files: [
      "lib/aiRecruitingAutomationHealthcareStaffing.ts",
      "app/(marketing)/us/ai-recruiting-automation-healthcare-staffing/page.tsx",
      "components/landing/ai-recruiting-automation-healthcare-staffing/AiRecruitingAutomationHealthcareStaffingHero.tsx",
    ],
    title: "AI Recruiting Automation for Healthcare Staffing | Huntlo",
    meta: "AI voice agents call nurses and allied health candidates, check licences, shifts and availability, then schedule interviews for your staffing team.",
    jsonLd: ["voiceServiceGraphJsonLd"],
    extra: [
      ['href: "/solutions/healthcare-recruitment"', "lib/aiRecruitingAutomationHealthcareStaffing.ts"],
      [
        'href="/solutions/healthcare-recruitment"',
        "components/landing/ai-recruiting-automation-healthcare-staffing/AiRecruitingAutomationHealthcareStaffingHero.tsx",
      ],
    ],
  },
  {
    id: "26-retail",
    files: [
      "lib/aiRecruitingAutomationRetail.ts",
      "app/(marketing)/us/ai-recruiting-automation-retail/page.tsx",
    ],
    title: "AI Recruiting Automation for Retail Hiring | Huntlo",
    meta: "Screen and schedule retail applicants fast with AI voice calls and texts that check shifts, store location and availability, store by store.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "27-response-intelligence",
    files: [
      "lib/aiCandidateResponseIntelligence.ts",
      "app/(marketing)/us/ai-candidate-response-intelligence/page.tsx",
    ],
    title: "AI Candidate Response Intelligence | Huntlo",
    meta: "Turn candidate replies and call answers into next steps: AI reads intent, flags urgency and routes follow-ups, with recruiters in control of every handoff.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "28-interview-workflow",
    files: [
      "lib/aiInterviewWorkflowAutomation.ts",
      "app/(marketing)/us/ai-interview-workflow-automation/page.tsx",
      "components/landing/ai-interview-workflow-automation/AiInterviewWorkflowAutomationHero.tsx",
    ],
    title: "AI Interview Workflow Automation Software | Huntlo",
    meta: "Automate the work around interviews: AI confirmation calls, reminders, feedback routing and candidate updates, so interviews happen and decisions move.",
    jsonLd: ["voiceServiceGraphJsonLd"],
    extra: [
      [
        "AI interview workflow automation software",
        "components/landing/ai-interview-workflow-automation/AiInterviewWorkflowAutomationHero.tsx",
      ],
    ],
  },
  {
    id: "29-workflow-integration",
    files: [
      "lib/aiRecruitingWorkflowIntegration.ts",
      "app/(marketing)/us/ai-recruiting-workflow-integration/page.tsx",
    ],
    title: "AI Recruiting Workflow Integration with Your ATS | Huntlo",
    meta: "Connect your ATS, calendars and messaging with Huntlo so AI voice call outcomes, transcripts and next steps sync back automatically.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "30-handoff",
    files: [
      "lib/aiRecruiterHandoffAutomation.ts",
      "app/(marketing)/us/ai-recruiter-handoff-automation/page.tsx",
    ],
    title: "AI Recruiter Handoff Automation | Huntlo",
    metaIncludes: ["handoff", "context"],
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "31-talent-pool",
    files: [
      "lib/aiTalentPoolEngagement.ts",
      "app/(marketing)/us/ai-talent-pool-engagement/page.tsx",
      "components/landing/ai-talent-pool-engagement/AiTalentPoolEngagementHero.tsx",
    ],
    title: "AI Talent Pool Engagement Automation | Huntlo",
    meta: "Keep talent pools warm with AI voice check-ins, texts and emails that update availability and interest, so the next search starts with ready candidates.",
    jsonLd: ["voiceServiceGraphJsonLd"],
    extra: [
      [
        "AI talent pool engagement automation",
        "components/landing/ai-talent-pool-engagement/AiTalentPoolEngagementHero.tsx",
      ],
    ],
  },
  {
    id: "32-pipeline",
    files: [
      "lib/aiCandidatePipelineAutomation.ts",
      "app/(marketing)/us/ai-candidate-pipeline-automation/page.tsx",
      "components/landing/ai-candidate-pipeline-automation/AiCandidatePipelineAutomationHero.tsx",
    ],
    title: "AI Candidate Pipeline Automation Software | Huntlo",
    meta: "Keep candidates moving through your pipeline with stage triggers, AI follow-up calls, reminders and recruiter handoffs that fire automatically.",
    jsonLd: ["voiceServiceGraphJsonLd"],
    extra: [
      [
        "AI candidate pipeline automation software",
        "components/landing/ai-candidate-pipeline-automation/AiCandidatePipelineAutomationHero.tsx",
      ],
    ],
  },
  {
    id: "33-crm",
    files: [
      "lib/aiCandidateRelationshipManagement.ts",
      "app/(marketing)/us/ai-candidate-relationship-management/page.tsx",
    ],
    title: "AI Candidate Relationship Management (CRM) | Huntlo",
    meta: "Keep candidate relationships alive after a role closes: AI organises history, calls and messages so recruiters re-engage the right people later.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "34-executive",
    files: [
      "lib/aiExecutiveSearchAutomation/index.ts",
      "app/(marketing)/us/ai-executive-search-automation/page.tsx",
      "components/landing/ai-executive-search-automation/AiExecutiveSearchAutomationHero.tsx",
    ],
    title: "AI Automation for Executive Search Firms | Huntlo",
    meta: "Support executive search with AI research coordination, candidate engagement and follow-ups, so partners spend time on relationships, not admin.",
    jsonLd: ["voiceServiceGraphJsonLd"],
    extra: [
      [
        "AI automation for executive search firms",
        "components/landing/ai-executive-search-automation/AiExecutiveSearchAutomationHero.tsx",
      ],
    ],
  },
  {
    id: "35-passive",
    files: [
      "lib/aiPassiveCandidateEngagement.ts",
      "app/(marketing)/us/ai-passive-candidate-engagement/page.tsx",
    ],
    title: "AI Passive Candidate Engagement Software | Huntlo",
    meta: "Engage passive talent with personalised AI outreach, reply handling and recruiter-led follow-up, so warm prospects never go cold.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "36-productivity",
    files: [
      "lib/aiRecruiterProductivity.ts",
      "app/(marketing)/us/ai-recruiter-productivity-software/page.tsx",
    ],
    title: "AI Recruiter Productivity Software | Huntlo",
    meta: "Give recruiters hours back: AI voice agents handle screening calls, scheduling and follow-ups while recruiters focus on closing hires.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "37-manufacturing",
    files: [
      "lib/aiRecruitingAutomationManufacturing/index.ts",
      "app/(marketing)/us/ai-recruiting-automation-manufacturing/page.tsx",
    ],
    title: "AI Recruiting Automation for Manufacturing | Huntlo",
    meta: "Hire plant and production workers faster: AI voice calls check shift, location and availability, then schedule interviews across every site.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "38-ops",
    files: [
      "lib/aiRecruitingOperationsAutomation/index.ts",
      "app/(marketing)/us/ai-recruiting-operations-automation/page.tsx",
    ],
    title: "AI Recruiting Operations Automation | Huntlo",
    meta: "Automate recruiting operations: AI calls, handoffs, follow-ups and status visibility across every requisition, built for TA ops leaders.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "39-workflow-intel",
    files: [
      "lib/aiRecruitmentWorkflowIntelligence.ts",
      "app/(marketing)/us/ai-recruitment-workflow-intelligence/page.tsx",
    ],
    title: "AI Recruitment Workflow Intelligence Software | Huntlo",
    meta: "See where hiring stalls: workflow intelligence surfaces delays, drop-offs and bottlenecks across calls and stages so teams fix them fast.",
    jsonLd: ["voiceServiceGraphJsonLd"],
  },
  {
    id: "40-availability",
    files: [
      "lib/aiVoiceCandidateAvailabilityScreening.ts",
      "app/(marketing)/in/ai-voice-candidate-availability-screening/page.tsx",
    ],
    title: "AI Voice Candidate Availability Screening | Huntlo",
    meta: "AI calls confirm availability, joining date, location and notice period before interviews, so recruiters only spend time on candidates who can join.",
    jsonLd: ["voiceServiceGraphJsonLd"],
    extra: [['areaServed: "India"', "app/(marketing)/in/ai-voice-candidate-availability-screening/page.tsx"]],
  },
];

function read(rel) {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

let failed = 0;
for (const c of checks) {
  const blobs = c.files.map((f) => {
    try {
      return { f, t: read(f) };
    } catch {
      return { f, t: "" };
    }
  });
  const all = blobs.map((b) => b.t).join("\n");
  const gaps = [];

  for (const f of c.files) {
    if (!blobs.find((b) => b.f === f)?.t) gaps.push(`missing file ${f}`);
  }
  if (c.title && !all.includes(c.title)) gaps.push(`title missing: ${c.title}`);
  if (c.meta && !all.includes(c.meta)) gaps.push(`meta missing: ${c.meta.slice(0, 60)}…`);
  if (c.metaIncludes) {
    for (const m of c.metaIncludes) {
      if (!all.toLowerCase().includes(m.toLowerCase())) gaps.push(`metaIncludes missing: ${m}`);
    }
  }
  for (const j of c.jsonLd || []) {
    if (!all.includes(j)) gaps.push(`jsonLd missing: ${j}`);
  }
  if (!all.includes("faqPageJsonLd") && !all.includes("FAQ")) {
    // soft: most pages have FAQ
  }
  for (const [needle, file] of c.extra || []) {
    const blob = blobs.find((b) => b.f === file)?.t || "";
    if (!blob.includes(needle)) gaps.push(`extra missing in ${file}: ${needle}`);
  }

  if (gaps.length) {
    failed++;
    console.log(`FAIL ${c.id}`);
    for (const g of gaps) console.log(`  - ${g}`);
  } else {
    console.log(`OK   ${c.id}`);
  }
}

console.log(failed ? `\n${failed} failed` : `\nAll ${checks.length} checks passed`);
process.exit(failed ? 1 : 0);
