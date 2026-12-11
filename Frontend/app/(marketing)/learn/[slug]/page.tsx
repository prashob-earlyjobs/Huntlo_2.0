import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LearnArticlePage } from "@/components/landing/learn/LearnArticlePage";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleGraphJsonLd, faqPageJsonLd, schemaDisplayName } from "@/lib/jsonLd";
import {
  getLearnPage,
  LEARN_PAGES,
  LEARN_PATH,
  learnPageOgImage,
  learnPath,
  plainText,
} from "@/lib/learnPages";
import { absoluteUrl, buildPageMetadata } from "@/lib/siteMetadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** Schema breadcrumb + DefinedTerm overrides aligned to SEO audit Excel. */
const LEARN_SCHEMA_OVERRIDES: Record<
  string,
  {
    breadcrumbName: string;
    definedTermName: string;
    definedTermDescription: string;
  }
> = {
  "what-is-ai-hiring-intelligence": {
    breadcrumbName: "What Is AI Hiring Intelligence?",
    definedTermName: "AI Hiring Intelligence",
    definedTermDescription:
      "AI hiring intelligence combines candidate, call and pipeline data so recruiters make better decisions faster.",
  },
  "what-is-candidate-intelligence": {
    breadcrumbName: "What Is Candidate Intelligence?",
    definedTermName: "Candidate Intelligence",
    definedTermDescription:
      "Candidate intelligence turns every interaction — especially AI voice calls — into structured signals about skills, availability and intent.",
  },
  "ai-hiring-orchestration": {
    breadcrumbName: "What Is AI Hiring Orchestration?",
    definedTermName: "AI Hiring Orchestration",
    definedTermDescription:
      "AI hiring orchestration connects sourcing, screening, scheduling and follow-ups so each stage triggers the next automatically.",
  },
  "what-is-agentic-hiring": {
    breadcrumbName: "What Is Agentic Hiring?",
    definedTermName: "Agentic Hiring",
    definedTermDescription:
      "Agentic hiring means AI agents plan and complete multi-step hiring tasks, like screening calls and scheduling, under recruiter oversight.",
  },
  "what-are-ai-recruiting-agents": {
    breadcrumbName: "What Are AI Recruiting Agents?",
    definedTermName: "AI Recruiting Agents",
    definedTermDescription:
      "AI recruiting agents handle sourcing, voice screening, outreach and scheduling within limits recruiters set.",
  },
  "conversation-intelligence-recruitment": {
    breadcrumbName: "Conversation Intelligence in Recruitment",
    definedTermName: "Conversation Intelligence",
    definedTermDescription:
      "Conversation intelligence analyses recruiter and AI voice calls, emails and messages to surface interest, questions, risks and next steps.",
  },
  "ai-hiring-vs-ats": {
    breadcrumbName: "AI Hiring Platform vs ATS",
    definedTermName: "AI Hiring Platform vs ATS",
    definedTermDescription:
      "An ATS records applications; AI hiring platforms find, call, screen and engage candidates.",
  },
  "what-is-voice-ai-recruiting": {
    breadcrumbName: "What Is Voice AI Recruiting?",
    definedTermName: "Voice AI Recruiting",
    definedTermDescription:
      "Voice AI recruiting uses AI phone agents to call, screen, schedule and follow up with candidates while recruiters review transcripts and decide.",
  },
  "voice-ai-hiring-india": {
    breadcrumbName: "Voice AI Hiring in India",
    definedTermName: "Voice AI Hiring in India",
    definedTermDescription:
      "Voice AI hiring in India uses phone agents for candidate conversations, with language coverage, consent and telephony reviewed by the hiring team.",
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return LEARN_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getLearnPage(slug);
  if (!page) {
    return { title: "Guide not found | Huntlo" };
  }
  const ogImage = learnPageOgImage(page.slug);
  const metadata = buildPageMetadata({
    title: page.seo.title,
    description: page.seo.description,
    ogTitle: page.seo.ogTitle,
    ogDescription: page.seo.ogDescription,
    ogImage,
    path: learnPath(page.slug),
  });
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: page.published,
      modifiedTime: page.lastUpdated,
    },
  };
}

export default async function LearnGuidePage({ params }: PageProps) {
  const { slug } = await params;
  const page = getLearnPage(slug);
  if (!page) {
    notFound();
  }

  const url = absoluteUrl(learnPath(page.slug));
  const schemaOverride = LEARN_SCHEMA_OVERRIDES[slug];
  const headline = schemaDisplayName(page.seo.title);
  const breadcrumbName = schemaOverride?.breadcrumbName ?? page.title;
  const definedTermName = schemaOverride?.definedTermName ?? page.name;
  const definedTermDescription =
    schemaOverride?.definedTermDescription ?? page.seo.description;

  return (
    <>
      <JsonLd
        data={[
          articleGraphJsonLd({
            articleId: `${url}#article`,
            url,
            headline,
            description: page.seo.description,
            authorName: page.author?.name,
            datePublished: page.published,
            definedTerm: page.definedTerm
              ? {
                  name: definedTermName,
                  description: definedTermDescription,
                }
              : undefined,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: "Learn", item: absoluteUrl(LEARN_PATH) },
              { name: breadcrumbName, item: url },
            ],
          }),
          faqPageJsonLd(
            page.faqs.map((faq) => ({ question: faq.question, answer: plainText(faq.answer) })),
          ),
        ]}
      />
      <LearnArticlePage page={page} />
    </>
  );
}
