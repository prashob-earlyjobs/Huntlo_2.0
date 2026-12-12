import type { Metadata } from "next";

import { AiVoiceRecruiterPageContent } from "@/components/marketing/ai-voice-recruiter/AiVoiceRecruiterPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AI_VOICE_RECRUITER_FAQS,
  AI_VOICE_RECRUITER_SEO,
  aiVoiceRecruiterMetadata,
} from "@/lib/aiVoiceRecruiter";
import { faqPageJsonLd, voiceProductGraphJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = aiVoiceRecruiterMetadata();

export default function AiVoiceRecruiterRoutePage() {
  return (
    <>
      <JsonLd
        data={[
          voiceProductGraphJsonLd({
            pageId: "https://www.huntlo.ai/ai-voice-recruiter#webpage",
            url: "https://www.huntlo.ai/ai-voice-recruiter",
            name: "AI Voice Recruiter: Hindi & English Phone Screens",
            description: AI_VOICE_RECRUITER_SEO.description,
            breadcrumbs: [
              { name: "Home", item: "https://www.huntlo.ai/" },
              {
                name: "AI Voice Recruiter: Hindi & English Phone Screens",
                item: "https://www.huntlo.ai/ai-voice-recruiter",
              },
            ],
          }),
          faqPageJsonLd([...AI_VOICE_RECRUITER_FAQS]),
        ]}
      />
      <AiVoiceRecruiterPageContent />
    </>
  );
}
