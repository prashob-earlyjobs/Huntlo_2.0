/** Quick smoke check that JSON-LD helpers emit expected @types. */
import {
  articleJsonLd,
  breadcrumbJsonLd,
  collectionPageJsonLd,
  definedTermJsonLd,
  videoObjectJsonLd,
  voiceProductGraphJsonLd,
  voiceServiceGraphJsonLd,
} from "../lib/jsonLd.ts";

function typesOf(data) {
  return JSON.stringify(data).match(/"@type":"[^"]+"/g) ?? [];
}

const samples = [
  [
    "workforce WebPage+Service+Breadcrumb",
    voiceServiceGraphJsonLd({
      pageId: "https://www.huntlo.ai/solutions/workforce-feedback#webpage",
      url: "https://www.huntlo.ai/solutions/workforce-feedback",
      name: "AI Employee Pulse Surveys by Voice | Huntlo",
      description:
        "Collect frontline employee feedback through short AI voice pulse surveys in their language, with results summarised for HR every cycle.",
      serviceType: "AI Employee Pulse Surveys by Voice",
      breadcrumbs: [
        { name: "Home", item: "https://www.huntlo.ai/" },
        {
          name: "Workforce Feedback",
          item: "https://www.huntlo.ai/solutions/workforce-feedback",
        },
      ],
    }),
  ],
  [
    "screening WebPage+SoftwareApplication+Breadcrumb",
    voiceProductGraphJsonLd({
      pageId: "https://www.huntlo.ai/capabilities/ai-candidate-screening#webpage",
      url: "https://www.huntlo.ai/capabilities/ai-candidate-screening",
      name: "AI Candidate Screening by Voice Call",
      description: "Huntlo AI voice agent calls every applicant",
      breadcrumbs: [
        { name: "Home", item: "https://www.huntlo.ai/" },
        { name: "Capabilities", item: "https://www.huntlo.ai/capabilities" },
        {
          name: "Screening",
          item: "https://www.huntlo.ai/capabilities/ai-candidate-screening",
        },
      ],
    }),
  ],
  [
    "demo VideoObject",
    videoObjectJsonLd({
      name: "Huntlo AI Voice Agent Demo",
      description: "See Huntlo AI voice agents",
      thumbnailUrl: "/og_image/demo-voice.jpg",
      embedUrl: "https://www.youtube.com/embed/wUob2ZudG_0",
      contentUrl: "https://www.youtube.com/watch?v=wUob2ZudG_0",
    }),
  ],
  [
    "learn Article+DefinedTerm",
    [
      articleJsonLd({
        headline: "What Is Agentic Hiring?",
        description: "Agentic hiring means AI agents plan and complete multi-step hiring tasks.",
        url: "https://www.huntlo.ai/learn/what-is-agentic-hiring",
        image: "/og_image/learn-what-is-agentic-hiring.jpg",
        datePublished: "2025-01-01",
        dateModified: "2026-01-01",
        author: { name: "Huntlo Team", jobTitle: "Editorial" },
      }),
      definedTermJsonLd({
        name: "Agentic Hiring",
        description: "AI agents plan and complete multi-step hiring tasks under recruiter oversight.",
        url: "https://www.huntlo.ai/learn/what-is-agentic-hiring",
      }),
      breadcrumbJsonLd([
        { name: "Home", href: "/" },
        { name: "Learn", href: "/learn" },
        { name: "Agentic Hiring", href: "/learn/what-is-agentic-hiring" },
      ]),
    ],
  ],
  [
    "research CollectionPage",
    collectionPageJsonLd({
      name: "AI Hiring Research & Recruitment Benchmarks",
      description: "Original research on AI voice screening",
      url: "/research",
      items: [{ name: "Report", href: "/research/state-of-ai-recruitment-2027" }],
    }),
  ],
];

for (const [label, data] of samples) {
  console.log(label + ":", typesOf(data).join(", "));
}
