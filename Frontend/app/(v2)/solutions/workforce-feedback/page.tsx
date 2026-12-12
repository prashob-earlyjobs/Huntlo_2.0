import type { Metadata } from "next";

import { ScreeningWorkflowPage } from "@/components/landing/agents/screening-workflow/ScreeningWorkflowPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  EMPLOYEE_PULSE_SURVEYS,
  EMPLOYEE_PULSE_SURVEYS_CAPABILITY_STATUS,
  EMPLOYEE_PULSE_SURVEYS_SEO,
  employeePulseSurveysMetadata,
  employeePulseSurveysPageUrl,
} from "@/lib/agents/employeePulseSurveys";
import { isIndexableCapability } from "@/lib/agents/types";
import { faqPageJsonLd, schemaDisplayName, voiceServiceGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = employeePulseSurveysMetadata();

export default function SolutionsWorkforceFeedbackPage() {
  const pageUrl = employeePulseSurveysPageUrl();
  const indexable = isIndexableCapability(
    EMPLOYEE_PULSE_SURVEYS_CAPABILITY_STATUS
  );
  const config = EMPLOYEE_PULSE_SURVEYS;
  const schemaName = schemaDisplayName(EMPLOYEE_PULSE_SURVEYS_SEO.title);

  return (
    <>
      {indexable ? (
        <JsonLd
          data={[
            voiceServiceGraphJsonLd({
              pageId: `${pageUrl}#webpage`,
              url: pageUrl,
              name: schemaName,
              description: EMPLOYEE_PULSE_SURVEYS_SEO.description,
              serviceType: "employee pulse survey",
              breadcrumbs: [
                { name: "Home", item: absoluteUrl("/") },
                { name: "Solutions", item: absoluteUrl("/solutions/ai-hiring-agents") },
                { name: schemaName, item: pageUrl },
              ],
            }),
            faqPageJsonLd([...config.faqs]),
          ]}
        />
      ) : null}
      <ScreeningWorkflowPage config={config} />
    </>
  );
}
