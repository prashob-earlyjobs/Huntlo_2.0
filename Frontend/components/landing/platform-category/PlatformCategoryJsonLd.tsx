import { JsonLd } from "@/components/seo/JsonLd";
import {
  articleGraphJsonLd,
  faqPageJsonLd,
  schemaDisplayName,
  voiceProductGraphJsonLd,
  webPageJsonLd,
} from "@/lib/jsonLd";
import { PLATFORM_PATH, type PlatformCategoryPageContent } from "@/lib/platformCategoryPages";
import { absoluteUrl, OG_IMAGES } from "@/lib/siteMetadata";

const VOICE_PRODUCT_SLUGS = new Set(["human-ai-hiring", "autonomous-recruiting"]);

export function PlatformCategoryJsonLd({ page }: { page: PlatformCategoryPageContent }) {
  const pageUrl = absoluteUrl(page.path);
  const ogImage = page.seo.ogImage ?? OG_IMAGES.platform;
  const schemaName = schemaDisplayName(page.seo.title);

  const schemaBreadcrumbs = [
    { name: "Home", item: absoluteUrl("/") },
    { name: "Platform", item: absoluteUrl(PLATFORM_PATH) },
    { name: schemaName, item: pageUrl },
  ];

  const primaryLd =
    page.variant === "editorial" || page.slug === "future-of-hiring-infrastructure"
      ? articleGraphJsonLd({
          articleId: `${pageUrl}#article`,
          url: pageUrl,
          headline: schemaName,
          description: page.seo.description,
          authorName: "Huntlo Editorial",
          datePublished: "2025-06-01",
          definedTerm: {
            name: "Voice hiring infrastructure",
            description: page.seo.description,
          },
          breadcrumbs: schemaBreadcrumbs,
        })
      : VOICE_PRODUCT_SLUGS.has(page.slug)
        ? voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: page.seo.description,
            breadcrumbs: schemaBreadcrumbs,
          })
        : webPageJsonLd({
            name: page.seo.title,
            description: page.seo.description,
            url: pageUrl,
            primaryImageOfPage: ogImage,
            aboutName: page.name,
            mainEntityName: `Huntlo ${page.name}`,
          });

  return <JsonLd data={[primaryLd, faqPageJsonLd([...page.faqs])]} />;
}