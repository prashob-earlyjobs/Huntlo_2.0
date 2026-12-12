import type { Metadata } from "next";

import { AgentsHubPage } from "@/components/landing/agents/AgentsHubPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AGENTS_HUB_PATH,
  AGENTS_HUB_SEO,
  agentsHubMetadata,
} from "@/lib/agents/agentsHub";
import { breadcrumbJsonLd, schemaDisplayName, webPageJsonLd } from "@/lib/jsonLd";
import { absoluteUrl, OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = agentsHubMetadata();

export default function AgentsHubRoutePage() {
  const pageUrl = absoluteUrl(AGENTS_HUB_PATH);

  return (
    <>
      <JsonLd
          data={[
            webPageJsonLd({
              name: schemaDisplayName(AGENTS_HUB_SEO.title),
              description: AGENTS_HUB_SEO.description,
              url: pageUrl,
              primaryImageOfPage: OG_IMAGES.agentsHub,
              aboutName: "AI Agents",
              mainEntityName: "Huntlo AI Agents",
            }),
            breadcrumbJsonLd([
              { name: "Home", href: "/" },
              { name: "AI Agents", href: AGENTS_HUB_PATH },
            ]),
          ]}
      />
      <AgentsHubPage />
    </>
  );
}
