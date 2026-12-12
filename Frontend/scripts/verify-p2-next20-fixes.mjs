import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const checks = [
  {
    id: 21,
    file: "lib/aiCandidateReEngagement.ts",
    title: "AI Candidate Re-Engagement: Reactivate Your ATS | Huntlo",
    meta: "Reactivate past applicants in your ATS with AI voice calls and texts that confirm interest and availability, then route warm candidates to recruiters.",
  },
  {
    id: 22,
    file: "lib/aiContractStaffingAutomation.ts",
    title: "AI Recruiting Automation for Contract Staffing | Huntlo",
    meta: "Fill contract roles faster: AI voice agents check availability, rates and start dates, follow up instantly and keep client submissions moving.",
  },
  {
    id: 23,
    file: "lib/aiRecruitingAgents.ts",
    title: "AI Recruiting Agents for US Talent Teams | Huntlo",
    meta: "AI recruiting agents that screen by phone, schedule, follow up and update your ATS, so US talent teams hire faster with recruiters approving each step.",
  },
  {
    id: 24,
    file: "lib/recruitmentAgencyAutomation.ts",
    title: "Recruitment Agency Automation Software | Huntlo",
    meta: "Automate agency recruiting: AI voice agents screen candidates for every client mandate, schedule interviews and keep submissions and clients updated.",
  },
  {
    id: 25,
    file: "lib/aiVoiceInterviewReminderCalls.ts",
    title: "AI Interview Reminder Calls in Hindi & English | Huntlo",
    meta: "Cut interview no-shows with AI reminder calls that confirm attendance, answer questions in Hindi, English or regional languages and flag drop-offs.",
  },
  {
    id: 26,
    file: "lib/aiVoiceSecurityFacilityStaffing.ts",
    title: "AI Voice Hiring for Security & Facility Staff | Huntlo",
    meta: "AI voice agents call security guards and facility staff candidates, check site, shift and availability in their language, and schedule joining.",
  },
  {
    id: 27,
    file: "lib/aiVoiceInterviewScheduling.ts",
    title: "AI Voice Interview Scheduling for Recruiters | Huntlo",
    meta: "AI voice calls confirm candidate interest, pick an interview slot, send reminders and reschedule automatically, in Hindi, English and more.",
  },
  {
    id: 28,
    file: "lib/aiRecruitmentCallingStaffingAgencies.ts",
    title: "AI Recruitment Calling for Staffing Agencies | Huntlo",
    meta: "Let AI make the first call: screen candidates for every client requirement, confirm interest and availability, and pass ready profiles to recruiters.",
    extra: "AGENCY_CALLING_PROOF_POINTS",
  },
  {
    id: 29,
    file: "lib/aiVoiceRecruitmentLogisticsWarehouse.ts",
    title: "AI Voice Hiring for Warehouse & Logistics Staff | Huntlo",
    meta: "AI voice calls ask warehouse and logistics candidates about location, shift and availability, screen them and book joining dates at volume.",
  },
  {
    id: 30,
    file: "lib/aiVoiceCandidateFollowUp.ts",
    title: "AI Voice Follow-Up Calls for Candidates | Huntlo",
    meta: "Automate candidate callbacks and follow-ups with AI voice calls that confirm interviews, chase documents and re-engage silent applicants.",
  },
  {
    id: 31,
    file: "lib/aiRecruitmentCallManagement.ts",
    title: "AI Recruitment Call Management Software | Huntlo",
    meta: "Track every recruitment call in one place: AI and recruiter calls, outcomes, transcripts, callbacks and next steps, with no spreadsheet tracking.",
  },
  {
    id: 32,
    file: "lib/aiVoiceCampusFresherHiring/index.ts",
    title: "AI Voice Hiring for Campus & Fresher Drives | Huntlo",
    meta: "Call thousands of students and freshers with AI: confirm interest, eligibility and drive attendance, run quick screens and schedule interviews.",
  },
  {
    id: 33,
    file: "lib/aiVoiceRetailFrontlineHiring.ts",
    title: "AI Voice Hiring for Retail Frontline Staff | Huntlo",
    meta: "AI voice calls screen retail store candidates for shift, store location and availability, then book interviews with store managers in their language.",
  },
  {
    id: 34,
    file: "lib/aiRecruitingStaffingAgencies.ts",
    title: "AI Recruiting Software for Staffing Agencies | Huntlo",
    meta: "AI recruiting software for staffing agencies: sourcing, AI voice screening and follow-ups that run beside your ATS with clean client handoffs.",
    extra: "/solutions/staffing-agencies",
  },
  {
    id: 35,
    file: "lib/huntlo360.ts",
    title: "Huntlo360: Voice-First Hiring Operating System",
    meta: "Huntlo360 brings voice agents, sourcing, screening, workflows and candidate intelligence into one hiring operating system for agencies and enterprises.",
  },
  {
    id: 36,
    file: "lib/gccRecruitmentSoftware.ts",
    title: "GCC Recruitment Software with AI Voice Screening | Huntlo",
    meta: "Recruitment software for Global Capability Centers: AI sourcing, voice screening and interview coordination to build engineering teams in India fast.",
    extra: "/solutions/global-capability-centers",
  },
  {
    id: 37,
    file: "lib/solutions/candidateQualification.ts",
    title: "AI Candidate Qualification by Voice | Huntlo",
    meta: "Qualify candidates through AI voice conversations: capture job fit, availability, pay expectations and readiness with structured outcomes.",
  },
  {
    id: 38,
    file: "lib/solutions/hrCoordination.ts",
    title: "AI HR Coordination Calls & Workflows | Huntlo",
    meta: "Let AI voice agents handle routine HR coordination: confirmations, reminders, document chases and updates, with outcomes logged for HR.",
  },
  {
    id: 39,
    file: "lib/solutions/candidateSourcing.ts",
    title: "AI Candidate Sourcing Platform | Huntlo",
    meta: "Discover relevant profiles, build shortlists and connect candidate sourcing to engagement with Huntlo.",
    extra: "https://www.huntlo.ai/platform/ai-sourcing",
  },
  {
    id: 40,
    file: "lib/agents/aiScreeningAgentWorkflow.ts",
    title: "AI Voice Screening Agent for Candidates | Huntlo",
    meta: "Screen every candidate with an AI voice agent that asks your knockout questions, scores answers and passes qualified people to recruiters with transcripts.",
  },
];

let failed = 0;
for (const c of checks) {
  const full = path.join(root, c.file);
  if (!fs.existsSync(full)) {
    console.log(`#${c.id} MISSING_FILE ${c.file}`);
    failed++;
    continue;
  }
  const text = fs.readFileSync(full, "utf8");
  const titleOk = text.includes(c.title);
  const metaOk = text.includes(c.meta);
  const extraOk = c.extra ? text.includes(c.extra) : true;
  const status = titleOk && metaOk && extraOk ? "OK" : "FAIL";
  if (status === "FAIL") failed++;
  console.log(
    `#${c.id} ${status} title=${titleOk} meta=${metaOk}${c.extra ? ` extra=${extraOk}` : ""}  ${c.file}`
  );
}

console.log(failed === 0 ? "\nALL P2 NEXT-20 CHECKS PASSED" : `\n${failed} CHECK(S) FAILED`);
process.exit(failed === 0 ? 0 : 1);
