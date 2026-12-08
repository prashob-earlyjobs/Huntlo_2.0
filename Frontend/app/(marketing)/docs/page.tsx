import { MarketingPageShell } from "@/components/landing/MarketingPageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { MARKETING_PAGES, marketingPageMetadata } from "@/lib/marketingPages";
import { absoluteUrl, OG_IMAGES } from "@/lib/siteMetadata";

const page = MARKETING_PAGES.documentation;
const PAGE_URL = absoluteUrl(page.path);

export const metadata = marketingPageMetadata("documentation");

export default function DocsPage() {
  const title = page.title;
  const description = page.description;

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            name: schemaDisplayName(title),
            description,
            url: PAGE_URL,
            primaryImageOfPage: OG_IMAGES.documentation,
            aboutName: "Huntlo documentation",
          }),
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "Documentation", href: page.path },
          ]),
        ]}
      />
      <MarketingPageShell eyebrow={page.eyebrow} title={page.title} description={page.description} />
    </>
  );
}