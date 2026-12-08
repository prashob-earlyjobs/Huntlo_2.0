import type { Metadata } from "next";

import { AiVoiceBpoRecruitmentPage } from "@/components/landing/ai-voice-bpo-recruitment/AiVoiceBpoRecruitmentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_BPO_RECRUITMENT_SEO,
  aiVoiceBpoRecruitmentMetadata,
} from "@/lib/aiVoiceBpoRecruitment";
import { voiceProductGraphJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = aiVoiceBpoRecruitmentMetadata();

export default function AiVoiceBpoRecruitmentRoutePage() {
  return (
    <>
      <JsonLd
        data={voiceProductGraphJsonLd({
          pageId: "https://www.huntlo.ai/in/ai-voice-bpo-recruitment#webpage",
          url: "https://www.huntlo.ai/in/ai-voice-bpo-recruitment",
          name: "AI Voice Screening for BPO Recruitment",
          description: AI_VOICE_BPO_RECRUITMENT_SEO.description,
          breadcrumbs: [
            { name: "Home", item: "https://www.huntlo.ai/" },
            {
              name: "AI Voice Screening for BPO Recruitment",
              item: "https://www.huntlo.ai/in/ai-voice-bpo-recruitment",
            },
          ],
        })}
      />
      <AiVoiceBpoRecruitmentPage />
    </>
  );
}
