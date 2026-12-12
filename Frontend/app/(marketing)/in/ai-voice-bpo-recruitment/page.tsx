import type { Metadata } from "next";

import { AiVoiceBpoRecruitmentPage } from "@/components/landing/ai-voice-bpo-recruitment/AiVoiceBpoRecruitmentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_BPO_RECRUITMENT_FAQS,
  AI_VOICE_BPO_RECRUITMENT_SEO,
  aiVoiceBpoRecruitmentMetadata,
} from "@/lib/aiVoiceBpoRecruitment";
import { faqPageJsonLd, voiceServiceGraphJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = aiVoiceBpoRecruitmentMetadata();

export default function AiVoiceBpoRecruitmentRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          voiceServiceGraphJsonLd({
            pageId: "https://www.huntlo.ai/in/ai-voice-bpo-recruitment#webpage",
            url: "https://www.huntlo.ai/in/ai-voice-bpo-recruitment",
            name: "AI Voice Recruitment for BPO & Call Centre Hiring",
            description: AI_VOICE_BPO_RECRUITMENT_SEO.description,
            serviceType: "BPO recruitment",
            areaServed: "India",
            availableLanguage: ["en", "hi", "regional languages"],
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              { name: "India", item: "https://www.huntlo.ai/in/ai-recruiting-agent" },
              {
                name: "AI Voice Recruitment for BPO & Call Centre Hiring",
                item: "https://www.huntlo.ai/in/ai-voice-bpo-recruitment",
              },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_BPO_RECRUITMENT_FAQS]),
        ]}
      />
      <AiVoiceBpoRecruitmentPage />
    </>
  );
}
