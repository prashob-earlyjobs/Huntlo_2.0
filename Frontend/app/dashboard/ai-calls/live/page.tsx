import type { Metadata } from "next";

import { LiveAiCallPage } from "@/components/ai-calls/live-ai-call-page";

export const metadata: Metadata = { title: "Live AI Call" };

export default function LiveAiCallRoute() {
  return <LiveAiCallPage />;
}
