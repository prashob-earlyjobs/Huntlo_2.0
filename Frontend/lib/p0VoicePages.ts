/** Primary P0 voice destinations — keep cross-links consistent across these pages. */
export const P0_VOICE_PAGES = [
  {
    label: "Home",
    href: "/",
    note: "Voice AI infrastructure for hiring & HR",
  },
  {
    label: "AI Voice Recruiter",
    href: "/ai-voice-recruiter",
    note: "Commercial pillar for Hindi & English phone screens",
  },
  {
    label: "Voice AI Infrastructure",
    href: "/platform/voice-ai",
    note: "Platform depth for hiring & HR teams",
  },
  {
    label: "AI Voice Interviews",
    href: "/capabilities/ai-voice-interviews",
    note: "Feature specs for structured screens",
  },
  {
    label: "AI Voice BPO Recruitment",
    href: "/in/ai-voice-bpo-recruitment",
    note: "India-focused BPO voice screening",
  },
  {
    label: "Joining Confirmation",
    href: "/solutions/joining-confirmation",
    note: "AI voice calls that confirm joining readiness",
  },
  {
    label: "Compare Voice AI",
    href: "/compare",
    note: "Huntlo vs Hunar, Bolna & Blue Machines",
  },
] as const;

export function p0VoiceLinksExcluding(href: string) {
  return P0_VOICE_PAGES.filter((page) => page.href !== href);
}
