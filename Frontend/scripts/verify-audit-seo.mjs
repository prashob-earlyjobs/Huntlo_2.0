import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const lib = path.join(root, "lib");
const ogDir = path.join(root, "public", "og_image");

const expected = [
  ["aiSourcingAgent.ts", "AI Sourcing Agent for Recruiters | Huntlo", "An AI sourcing agent that searches continuously, ranks candidates against your role and passes the best ones to AI voice outreach automatically.", "aiSourcingAgent", "ai-sourcing-agent.jpg"],
  ["aiOutreachAgent.ts", "AI Outreach Agent for Candidate Calls & Messages | Huntlo", "An AI outreach agent that calls, messages and follows up with candidates in context, adapts to replies and books the next step without recruiter chasing.", "aiOutreachAgent", "ai-outreach-agent.jpg"],
  ["aiRecruitingWorkflowOrchestration.ts", "AI Recruiting Workflow Orchestration Software | Huntlo", "Orchestrate recruiting workflows so each stage triggers the next: AI calls, candidate replies, approvals and handoffs move without manual reminders.", "usAiRecruitingWorkflowOrchestration", "us-ai-recruiting-workflow-orchestration.jpg"],
  ["aiRecruitmentAutomationRpo.ts", "AI Recruitment Automation for RPO Providers | Huntlo", "Run consistent screening calls, follow-ups and scheduling across every RPO client program with AI voice agents and per-client workflows.", "usAiRecruitmentAutomationRpo", "us-ai-recruitment-automation-rpo.jpg"],
  ["aiRecruitingAutomationRetail.ts", "AI Recruiting Automation for Retail Hiring | Huntlo", "Screen and schedule retail applicants fast with AI voice calls and texts that check shifts, store location and availability, store by store.", "usAiRecruitingAutomationRetail", "us-ai-recruiting-automation-retail.jpg"],
  ["aiCandidateResponseIntelligence.ts", "AI Candidate Response Intelligence | Huntlo", "Turn candidate replies and call answers into next steps: AI reads intent, flags urgency and routes follow-ups, with recruiters in control of decisions.", "usAiCandidateResponseIntelligence", "us-ai-candidate-response-intelligence.jpg"],
  ["aiInterviewWorkflowAutomation.ts", "AI Interview Workflow Automation | Huntlo", "Automate interview workflows with AI voice confirmations, reminders, panel coordination and structured feedback collection.", "usAiInterviewWorkflowAutomation", "us-ai-interview-workflow-automation.jpg"],
  ["aiRecruitmentWorkflowIntelligence.ts", "AI Recruiting Workflow Intelligence | Huntlo", "Get clear visibility into recruiting workflows: AI tracks calls, replies, handoffs and bottlenecks so TA leaders can act faster.", "usAiRecruitingWorkflowIntelligence", "us-ai-recruiting-workflow-intelligence.jpg"],
  ["aiRecruiterHandoffAutomation.ts", "AI Recruiter Handoff Automation | Huntlo", "Automate clean handoffs from AI voice agents to recruiters with full context, transcripts and next-step recommendations.", "usAiRecruiterHandoffAutomation", "us-ai-recruiter-handoff-automation.jpg"],
  ["aiTalentPoolEngagement.ts", "AI Talent Pool Engagement Software | Huntlo", "Keep your talent pool warm with AI voice and WhatsApp outreach that re-engages passive candidates when roles open.", "usAiTalentPoolEngagement", "us-ai-talent-pool-engagement.jpg"],
  ["aiCandidatePipelineAutomation.ts", "AI Candidate Pipeline Automation | Huntlo", "Move candidates through the pipeline automatically with AI voice calls, follow-ups and clear recruiter handoffs at every stage.", "usAiCandidatePipelineAutomation", "us-ai-candidate-pipeline-automation.jpg"],
  ["aiCandidateRelationshipManagement.ts", "AI Candidate Relationship Management (CRM) | Huntlo", "Keep candidate relationships alive after a role closes: AI organises history, calls and messages so recruiters re-engage the right people later.", "usAiCandidateRelationshipManagement", "us-ai-candidate-relationship-management.jpg"],
  ["aiExecutiveSearchAutomation/index.ts", "AI Automation for Executive Search Firms | Huntlo", "Support executive search with AI research coordination, candidate engagement and follow-ups, so partners spend time on relationships, not admin.", "usAiExecutiveSearchAutomation", "us-ai-executive-search-automation.jpg"],
  ["aiPassiveCandidateEngagement.ts", "AI Passive Candidate Engagement Software | Huntlo", "Engage passive talent with personalised AI outreach, reply handling and recruiter-led follow-up, so warm prospects never go cold.", "usAiPassiveCandidateEngagement", "us-ai-passive-candidate-engagement.jpg"],
  ["aiRecruiterProductivity.ts", "AI Recruiter Productivity Software | Huntlo", "Give recruiters hours back: AI voice agents handle screening calls, scheduling and follow-ups while recruiters focus on closing hires.", "usAiRecruiterProductivitySoftware", "us-ai-recruiter-productivity-software.jpg"],
  ["aiRecruitingAutomationManufacturing/index.ts", "AI Recruiting Automation for Manufacturing | Huntlo", "Hire plant and production workers faster: AI voice calls check shift, location and availability, then schedule interviews across every site.", "usAiRecruitingAutomationManufacturing", "us-ai-recruiting-automation-manufacturing.jpg"],
  ["aiRecruitingOperationsAutomation/index.ts", "AI Recruiting Operations Automation | Huntlo", "Automate recruiting operations: AI calls, handoffs, follow-ups and status visibility across every requisition, built for TA ops leaders.", "usAiRecruitingOperationsAutomation", "us-ai-recruiting-operations-automation.jpg"],
];

let fail = 0;
for (const [file, title, desc, ogKey, ogFile] of expected) {
  const text = fs.readFileSync(path.join(lib, file), "utf8");
  const t = text.match(/title:\s*"([^"]+)"/);
  const d = text.match(/description:\s*\n?\s*"([^"]+)"/);
  const o = text.match(/ogImage:\s*OG_IMAGES\.(\w+)/);
  const a = text.match(/ogImageAlt:\s*"([^"]+)"/);
  const issues = [];
  if (!t || t[1] !== title) issues.push(`TITLE got: ${t?.[1]}`);
  if (!d || d[1] !== desc) issues.push(`DESC got: ${d?.[1]}`);
  if (!o || o[1] !== ogKey) issues.push(`OG key got: ${o?.[1]}`);
  if (!a) issues.push("missing ogImageAlt");
  const ogPath = path.join(ogDir, ogFile);
  if (!fs.existsSync(ogPath)) issues.push(`missing file ${ogFile}`);
  if (issues.length) {
    fail++;
    console.log("FAIL", file);
    for (const i of issues) console.log("  ", i);
  } else {
    console.log("OK", file);
  }
}
console.log(fail ? `${fail} failures` : "ALL 17 OK");
process.exit(fail ? 1 : 0);
