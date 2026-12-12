import type { Metadata } from "next";

import { RecruitmentOperationsPage } from "@/components/landing/recruitment-operations/RecruitmentOperationsPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  RECRUITMENT_OPERATIONS_PATH,
  recruitmentOperationsMetadata,
} from "@/lib/recruitmentOperations";

export const metadata: Metadata = recruitmentOperationsMetadata();

export default function RecruitmentOperationsRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(RECRUITMENT_OPERATIONS_PATH)} />
      <RecruitmentOperationsPage />
    </>
  );
}
