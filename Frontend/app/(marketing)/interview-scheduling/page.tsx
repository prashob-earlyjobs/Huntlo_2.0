import type { Metadata } from "next";

import { InterviewSchedulingPage } from "@/components/landing/interview-scheduling/InterviewSchedulingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  INTERVIEW_SCHEDULING_PATH,
  interviewSchedulingMetadata,
} from "@/lib/interviewScheduling";

export const metadata: Metadata = interviewSchedulingMetadata();

export default function InterviewSchedulingRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(INTERVIEW_SCHEDULING_PATH)} />
      <InterviewSchedulingPage />
    </>
  );
}
