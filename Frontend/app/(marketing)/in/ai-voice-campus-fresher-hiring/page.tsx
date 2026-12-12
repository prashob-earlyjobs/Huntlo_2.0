import type { Metadata } from "next";

import { AiVoiceCampusFresherHiringPage } from "@/components/landing/ai-voice-campus-fresher-hiring/AiVoiceCampusFresherHiringPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketingPageJsonLd } from "@/lib/jsonLd";
import {
  AI_VOICE_CAMPUS_FRESHER_HIRING_PATH,
  aiVoiceCampusFresherHiringMetadata,
} from "@/lib/aiVoiceCampusFresherHiring";

export const metadata: Metadata = aiVoiceCampusFresherHiringMetadata();

export default function AiVoiceCampusFresherHiringRoutePage() {
  return (
    <>
      <JsonLd data={marketingPageJsonLd(AI_VOICE_CAMPUS_FRESHER_HIRING_PATH)} />
      <AiVoiceCampusFresherHiringPage />
    </>
  );
}
