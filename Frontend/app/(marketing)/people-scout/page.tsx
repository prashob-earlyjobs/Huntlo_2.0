import type { Metadata } from "next";

import { PeopleScoutPage } from "@/components/landing/people-scout/PeopleScoutPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd, schemaDisplayName, voiceProductGraphJsonLd } from "@/lib/jsonLd";
import {
  PEOPLE_SCOUT_FAQS,
  PEOPLE_SCOUT_PATH,
  PEOPLE_SCOUT_SEO,
  peopleScoutMetadata,
} from "@/lib/peopleScout";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = peopleScoutMetadata();

export default function PeopleScoutRoutePage() {
  const pageUrl = absoluteUrl(PEOPLE_SCOUT_PATH);
  const schemaName = schemaDisplayName(PEOPLE_SCOUT_SEO.title);

  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: `${pageUrl}#webpage`,
            url: pageUrl,
            name: schemaName,
            description: PEOPLE_SCOUT_SEO.description,
            breadcrumbs: [
              { name: "Home", item: absoluteUrl("/") },
              { name: schemaName, item: pageUrl },
            ],
          }),
          faqPageJsonLd([...PEOPLE_SCOUT_FAQS]),
        ]}
      />
      <PeopleScoutPage />
    </>
  );
}