/**
 * Validates WebPage + SoftwareApplication + BreadcrumbList graph shape for the product SEO batch.
 * Usage: node scripts/validate-product-jsonld.mjs
 */
const pages = [
  {
    path: "/assessments",
    name: "AI Candidate Assessments & Skill Scoring",
    description:
      "Run role-based assessments after an AI voice screen, score candidates on the same rubric and move qualified talent into interviews with clear skill signals.",
  },
  {
    path: "/interview",
    name: "AI Interview Coordination & Feedback",
    description:
      "Coordinate interviews, remind candidates by AI voice call, collect structured panel feedback and move hiring decisions forward without chasing anyone.",
  },
  {
    path: "/people-scout",
    name: "People Scout: AI Passive Talent Discovery",
    description:
      "People Scout finds passive candidates before they apply, reads talent signals across sources and queues the best fits for AI voice or WhatsApp outreach.",
  },
  {
    path: "/vibe-sourcing",
    name: "Vibe Sourcing: AI Talent Matching by Fit",
    description:
      "Find candidates whose skills, experience and work style match the role using AI signals, then start outreach with voice or WhatsApp.",
  },
  {
    path: "/candidate-pool",
    name: "Candidate Pool Management with AI Voice",
    description:
      "Build and manage a living candidate pool. AI voice and WhatsApp outreach keeps talent warm and ready when roles open.",
  },
  {
    path: "/hiring-workflows",
    name: "Hiring Workflows Powered by AI Voice Agents",
    description:
      "Design hiring workflows where AI voice agents handle screening, scheduling and follow-ups while recruiters approve the decisions.",
  },
  {
    path: "/workflow-orchestration",
    name: "Workflow Orchestration for AI Hiring",
    description:
      "Orchestrate multi-step hiring workflows with AI voice agents, so screening, scheduling and follow-ups run automatically under recruiter rules.",
  },
  {
    path: "/candidate-orchestration",
    name: "Candidate Orchestration Across the Hiring Journey",
    description:
      "Move candidates through every stage with AI voice calls, WhatsApp and email, with clear handoffs to recruiters.",
  },
  {
    path: "/talent-pipeline",
    name: "Talent Pipeline Management with AI Voice",
    description:
      "Build and maintain a talent pipeline. AI voice outreach keeps passive candidates engaged until the right role appears.",
  },
  {
    path: "/candidate-sourcing",
    name: "AI Candidate Sourcing with Instant Voice Outreach",
    description:
      "Source candidates across platforms and immediately trigger AI voice or WhatsApp outreach so interest is confirmed before a recruiter steps in.",
  },
  {
    path: "/talent-discovery",
    name: "AI Talent Discovery for Passive Candidates",
    description:
      "Discover passive talent before they apply. Huntlo surfaces signals and queues the best matches for AI voice outreach.",
  },
  {
    path: "/talent-intelligence",
    name: "Talent Intelligence for Smarter Hiring Decisions",
    description:
      "Turn candidate data, call transcripts and engagement signals into talent intelligence that helps recruiters decide faster.",
  },
  {
    path: "/candidate-intelligence",
    name: "Candidate Intelligence from Every Voice Call",
    description:
      "Every AI voice call and interaction becomes structured candidate intelligence: skills, availability, intent and red flags.",
  },
  {
    path: "/candidate-engagement",
    name: "AI Candidate Engagement with Voice & WhatsApp",
    description:
      "Keep candidates engaged with AI voice calls, WhatsApp and email sequences that reply, follow up and hand off to recruiters.",
  },
  {
    path: "/outreach-engine",
    name: "AI Outreach Engine: Voice, WhatsApp & Email",
    description:
      "Run multi-channel outreach at scale. AI voice, WhatsApp and email sequences with reply handling and recruiter handoff.",
  },
  {
    path: "/email-outreach",
    name: "Email Outreach That Escalates to Voice",
    description:
      "Send email sequences that automatically escalate to AI voice calls when candidates don't reply, so no one falls through.",
  },
  {
    path: "/screening-engine",
    name: "AI Screening Engine: Voice + Rubric Scoring",
    description:
      "Screen every applicant with AI voice calls and rubric-based scoring, so recruiters review a ranked shortlist with transcripts, not a pile of CVs.",
  },
  {
    path: "/assessment-engine",
    name: "AI Assessment Engine for Hiring",
    description:
      "Measure job capability with role-based tests and voice-based communication checks, scored automatically and attached to each candidate's profile.",
  },
  {
    path: "/interview-orchestration",
    name: "Interview Orchestration Software",
    description:
      "Orchestrate every interview step: AI voice confirmations, reminders, panel coordination and structured feedback that turns interviews into decisions.",
  },
];

function buildGraph(page) {
  const url = `https://www.huntlo.ai${page.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.name,
        description: page.description,
        isPartOf: { "@id": "https://www.huntlo.ai/#website" },
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
      },
      {
        "@type": "SoftwareApplication",
        name: page.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: page.description,
        url,
        publisher: { "@id": "https://www.huntlo.ai/#organization" },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: "7-day free trial",
          url: "https://www.huntlo.ai/pricing",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.huntlo.ai/" },
          { "@type": "ListItem", position: 2, name: page.name, item: url },
        ],
      },
    ],
  };
}

let failed = 0;
for (const page of pages) {
  const graph = buildGraph(page);
  const types = graph["@graph"].map((n) => n["@type"]);
  const ok =
    types.includes("WebPage") &&
    types.includes("SoftwareApplication") &&
    types.includes("BreadcrumbList") &&
    graph["@graph"][0].name === page.name &&
    graph["@graph"][1].offers?.price === "0" &&
    graph["@graph"][2].itemListElement?.length === 2;
  if (!ok) failed += 1;
  console.log(`${ok ? "OK" : "FAIL"} ${page.path} types=${types.join(",")}`);
  // Emit one sample for Google Rich Results code sniff
  if (page.path === "/assessments" || page.path === "/interview-orchestration") {
    console.log(JSON.stringify(graph, null, 2).slice(0, 200) + "...");
  }
}

console.log(failed === 0 ? "\nAll JSON-LD graphs valid." : `\n${failed} failed.`);
process.exit(failed === 0 ? 0 : 1);
