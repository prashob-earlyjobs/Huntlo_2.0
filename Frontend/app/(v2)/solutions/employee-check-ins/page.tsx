import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  NEW_HIRE_CHECK_IN_SURVEYS,
  NEW_HIRE_CHECK_IN_SURVEYS_CAPABILITY_STATUS,
  NEW_HIRE_CHECK_IN_SURVEYS_SEO,
  newHireCheckInSurveysMetadata,
  newHireCheckInSurveysPageUrl,
} from "@/lib/agents/newHireCheckInSurveys";
import { isIndexableCapability } from "@/lib/agents/types";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = newHireCheckInSurveysMetadata();

const schemaName = schemaDisplayName(NEW_HIRE_CHECK_IN_SURVEYS_SEO.title);

export default function SolutionsEmployeeCheckInsPage() {
  const pageUrl = newHireCheckInSurveysPageUrl();
  const indexable = isIndexableCapability(
    NEW_HIRE_CHECK_IN_SURVEYS_CAPABILITY_STATUS
  );
  const config = NEW_HIRE_CHECK_IN_SURVEYS;

  return (
    <>
      {indexable ? (
        <JsonLd
          data={[
            voiceServiceGraphJsonLd({
              pageId: `${pageUrl}#webpage`,
              url: pageUrl,
              name: schemaName,
              description: NEW_HIRE_CHECK_IN_SURVEYS_SEO.description,
              serviceType: "AI new-hire check-in calls (30/60/90 days)",
              breadcrumbs: config.breadcrumbs.map((item) => ({
                name: item.name,
                item: absoluteUrl(item.href),
              })),
            }),
            faqPageJsonLd([...config.faqs]),
          ]}
        />
      ) : null}
      <ScreeningWorkflowPage config={config} />
    </>
  );
}