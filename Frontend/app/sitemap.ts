import type { MetadataRoute } from "next";

import { fetchBlogSitemapEntries } from "@/lib/blog";
import { CAPABILITY_PAGES, capabilityPath } from "@/lib/capabilityPages";
import { COMPARISON_HUB_ENTRIES } from "@/lib/comparisons";
import { LEARN_PAGES, LEARN_PATH, learnPath } from "@/lib/learnPages";
import { PLATFORM_CATEGORY_PAGES } from "@/lib/platformCategoryPages";
import { SOLUTION_PAGES as INDUSTRY_SOLUTION_PAGES, solutionPath } from "@/lib/industrySolutionPages";
import { isResearchPublished, RESEARCH_PATH, RESEARCH_REPORTS, researchPath } from "@/lib/researchPages";
import { listSolutionPages } from "@/lib/solutionPages";
import { TOOL_PAGES, TOOLS_PATH, toolPath } from "@/lib/toolsPages";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.huntlo.ai";
const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!allowIndexing) {
    return [];
  }

  const blogPosts = await fetchBlogSitemapEntries();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/capabilities`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/sourcing`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/candidate-outreach`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/screening`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/assessments`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/interview`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/people-scout`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.96 },
    { url: `${SITE_URL}/ai-voice-recruiter`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.96 },
    { url: `${SITE_URL}/vibe-sourcing`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/candidate-pool`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.88 },
    { url: `${SITE_URL}/integrations`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.88 },
    { url: `${SITE_URL}/platform`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/platform/voice-ai`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${SITE_URL}/platform/ai-sourcing`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/platform/ai-engagement`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/platform/conversation-intelligence`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ai-hiring-infrastructure`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.99,
    },
    {
      url: `${SITE_URL}/hiring-os`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/agentic-hiring`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.99,
    },
    {
      url: `${SITE_URL}/agentic-ai-platform`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.99,
    },
    {
      url: `${SITE_URL}/hiring-workflows`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.94,
    },
    {
      url: `${SITE_URL}/workflow-orchestration`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.94,
    },
    {
      url: `${SITE_URL}/candidate-orchestration`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.93,
    },
    {
      url: `${SITE_URL}/talent-pipeline`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.93,
    },
    {
      url: `${SITE_URL}/talent-operations`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.93,
    },
    {
      url: `${SITE_URL}/recruitment-operations`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.93,
    },
    {
      url: `${SITE_URL}/candidate-sourcing`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/talent-discovery`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/talent-intelligence`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/candidate-intelligence`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/candidate-engagement`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/outreach-engine`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/email-outreach`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/whatsapp-recruiting`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/screening-engine`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/assessment-engine`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/interview-orchestration`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/interview-scheduling`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${SITE_URL}/follow-up-automation`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${SITE_URL}/ai-recruiting-agent`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.99,
    },
    {
      url: `${SITE_URL}/in/ai-recruiting-agent`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/ai-sourcing-agent`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/ai-outreach-agent`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${SITE_URL}/ai-screening-agent`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${SITE_URL}/ai-interview-agent`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${SITE_URL}/ai-scheduling-agent`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.92,
    },
    {
      url: `${SITE_URL}/recruiting-agents`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/us/agentic-ai-recruiting-software`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruiting-workflow-orchestration`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-interview-scheduling-automation`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-candidate-re-engagement`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruitment-automation-rpo`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruiting-automation-multi-location`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruiting-automation-healthcare-staffing`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruiting-automation-retail`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-candidate-response-intelligence`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-interview-workflow-automation`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruiting-workflow-integration`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruiter-handoff-automation`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-talent-pool-engagement`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-candidate-pipeline-automation`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-candidate-relationship-management`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-contract-staffing-automation`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-executive-search-automation`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-passive-candidate-engagement`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruiter-productivity-software`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruiting-agents`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruiting-automation-manufacturing`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruiting-operations-automation`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/ai-recruitment-workflow-intelligence`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/us/recruitment-agency-automation`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-interview-reminder-calls`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-security-facility-staffing`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-interview-scheduling`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-bpo-recruitment`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-candidate-screening`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-recruitment-calling-staffing-agencies`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-logistics-warehouse-hiring`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-delivery-partner-hiring`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-candidate-follow-up`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-recruitment-call-management`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-campus-fresher-hiring`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-candidate-availability-screening`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-candidate-database-reactivation`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-field-sales-hiring`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-inside-sales-hiring`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/in/ai-voice-retail-frontline-hiring`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.96,
    },
    {
      url: `${SITE_URL}/recruiting-workflow-automation`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/automated-candidate-follow-up`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/ai-recruiting-staffing-agencies`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/huntlo360`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/gcc-recruitment-software`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/gcc-hiring-platform`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/ai-recruiting-for-gccs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/gcc-talent-intelligence`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/gcc-sourcing-automation`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/solutions/ai-hiring-agents`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/solutions/ai-onboarding-agents`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/solutions/ai-retention-agents`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/solutions/candidate-qualification`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/solutions/hr-coordination`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/solutions/candidate-sourcing`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/solutions/ai-screening`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/solutions/interview-coordination`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/solutions/joining-confirmation`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/solutions/pre-joining-follow-ups`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/solutions/day-1-readiness`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/solutions/employee-check-ins`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/solutions/workforce-feedback`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/solutions/hr-follow-ups`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/solutions/concern-identification`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },

    { url: `${SITE_URL}/pricing`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/industries`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    {
      url: `${SITE_URL}/industries/logistics-warehousing`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/industries/ecommerce-quick-commerce`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/industries/retail-qsr`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/industries/bpo-customer-support`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/industries/manufacturing`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${SITE_URL}/industries/staffing-recruitment`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },

    { url: `${SITE_URL}/resources`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/docs`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/compare`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/faqs`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/demo`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/signup`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/login`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`,
    lastModified: post.updatedAt ? new Date(post.updatedAt) : new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const compareRoutes: MetadataRoute.Sitemap = COMPARISON_HUB_ENTRIES.map((entry) => ({
    url: `${SITE_URL}${entry.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.82,
  }));

  const solutionHrefs = new Set([
    ...INDUSTRY_SOLUTION_PAGES.map((page) => solutionPath(page.slug)),
    ...listSolutionPages().map((page) => page.href),
  ]);
  const solutionRoutes: MetadataRoute.Sitemap = [...solutionHrefs].map((href) => ({
    url: `${SITE_URL}${href}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const capabilityRoutes: MetadataRoute.Sitemap = CAPABILITY_PAGES.map((page) => ({
    url: `${SITE_URL}${capabilityPath(page.slug)}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const platformCategoryRoutes: MetadataRoute.Sitemap = PLATFORM_CATEGORY_PAGES.map((page) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const learnLastModified = LEARN_PAGES.map((page) => page.lastUpdated).sort().at(-1);
  const learnRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}${LEARN_PATH}`,
      lastModified: learnLastModified ? new Date(learnLastModified) : new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...LEARN_PAGES.map((page) => ({
      url: `${SITE_URL}${learnPath(page.slug)}`,
      lastModified: new Date(page.lastUpdated),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  const researchLastModified = RESEARCH_REPORTS.map((report) => report.lastUpdated).sort().at(-1);
  const researchRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}${RESEARCH_PATH}`,
      lastModified: researchLastModified ? new Date(researchLastModified) : new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    ...RESEARCH_REPORTS.filter(isResearchPublished).map((report) => ({
      url: `${SITE_URL}${researchPath(report.slug)}`,
      lastModified: new Date(report.lastUpdated),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  const toolsLastModified = TOOL_PAGES.map((tool) => tool.lastUpdated).sort().at(-1);
  const toolRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}${TOOLS_PATH}`,
      lastModified: toolsLastModified ? new Date(toolsLastModified) : new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    ...TOOL_PAGES.map((tool) => ({
      url: `${SITE_URL}${toolPath(tool.slug)}`,
      lastModified: new Date(tool.lastUpdated),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  const allRoutes = [
    ...staticRoutes,
    ...platformCategoryRoutes,
    ...capabilityRoutes,
    ...learnRoutes,
    ...researchRoutes,
    ...toolRoutes,
    ...solutionRoutes,
    ...blogRoutes,
    ...compareRoutes,
  ];

  // Keep first occurrence when the same absolute URL appears more than once.
  const seen = new Set<string>();
  return allRoutes.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
