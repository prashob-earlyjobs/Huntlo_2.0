import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const checks = [
  {
    id: "whatsapp",
    file: "lib/whatsappRecruiting.ts",
    title: "WhatsApp Recruiting Automation for India | Huntlo",
    meta: "Screen, schedule and follow up with candidates on WhatsApp, and switch to an AI voice call when they don't reply. Built for high-volume hiring in India.",
  },
  {
    id: "interview-scheduling",
    file: "lib/interviewScheduling.ts",
    title: "AI Interview Scheduling by Voice Call | Huntlo",
    meta: "Huntlo's AI calls candidates to confirm slots, books interviews in your calendar, sends reminders and reschedules no-shows automatically.",
  },
  {
    id: "follow-up",
    file: "lib/followUpAutomation.ts",
    title: "Candidate Follow-Up Automation with AI Calls | Huntlo",
    meta: "Automate candidate follow-ups with AI voice calls, WhatsApp and email so no applicant goes quiet between screening, interview and joining.",
  },
  {
    id: "screening-agent",
    file: "lib/aiScreeningAgent.ts",
    title: "AI Screening Agent: Voice Interviews at Scale | Huntlo",
    meta: "Huntlo's AI screening agent runs voice interviews with every applicant, asks role-specific questions, scores answers and flags who to advance.",
  },
  {
    id: "interview-agent",
    file: "lib/aiInterviewAgent.ts",
    title: "AI Interview Agent for First-Round Voice Interviews | Huntlo",
    meta: "Run first-round interviews with an AI voice agent that asks structured questions, follows up naturally and delivers scores and transcripts to recruiters.",
  },
  {
    id: "us-agentic",
    file: "lib/agenticAiRecruitingSoftware.ts",
    title: "Agentic AI Recruiting Software for US Teams | Huntlo",
    meta: "Agentic AI recruiting software for US talent teams: AI voice screening, outreach and follow-ups run between your ATS and recruiters, with approvals built in.",
  },
  {
    id: "us-scheduling",
    file: "lib/aiInterviewSchedulingAutomation.ts",
    title: "AI Interview Scheduling Automation for US Teams | Huntlo",
    meta: "Automate interview scheduling with AI calls and texts: self-booking, panel coordination, reminders and rescheduling, with recruiter oversight.",
  },
];

let failed = 0;
for (const item of checks) {
  const text = fs.readFileSync(path.join(root, item.file), "utf8");
  const titleOk = text.includes(item.title);
  const metaOk = text.includes(item.meta);
  const lengthOk = item.title.length <= 60 && item.meta.length <= 160;
  const status = titleOk && metaOk && lengthOk ? "OK" : "FAIL";
  if (status === "FAIL") failed += 1;
  console.log(
    `${status} ${item.id} | title ${item.title.length}/60 found=${titleOk} | meta ${item.meta.length}/160 found=${metaOk}`,
  );
}

const auto = fs.readFileSync(
  path.join(root, "lib/automatedCandidateFollowUp.ts"),
  "utf8",
);
const canonicalOk = auto.includes(
  'canonical: "https://www.huntlo.ai/follow-up-automation"',
);
console.log(
  `${canonicalOk ? "OK" : "FAIL"} automated-follow-up canonical → /follow-up-automation`,
);
if (!canonicalOk) failed += 1;

const jsonLd = fs.readFileSync(path.join(root, "lib/jsonLd.ts"), "utf8");
const hubOk =
  jsonLd.includes("/ai-screening-agent") &&
  jsonLd.includes("/ai-interview-agent") &&
  jsonLd.includes("/ai-scheduling-agent");
console.log(`${hubOk ? "OK" : "FAIL"} recruiting-agents ItemList includes agent pages`);
if (!hubOk) failed += 1;

process.exit(failed ? 1 : 0);
