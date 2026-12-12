import type { Metadata } from "next";

import { TalentOperationsPage } from "@/components/landing/talent-operations/TalentOperationsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  TALENT_OPERATIONS_PATH,
  talentOperationsMetadata,
} from "@/lib/talentOperations";

export const metadata: Metadata = talentOperationsMetadata();

export default function TalentOperationsRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(TALENT_OPERATIONS_PATH)} />
      <TalentOperationsPage />
    </>
  );
}