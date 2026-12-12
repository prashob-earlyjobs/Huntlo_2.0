import Link from "next/link";

import { MarketingPageShell } from "@/components/landing/MarketingPageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { MARKETING_PAGES, marketingPageMetadata } from "@/lib/marketingPages";
import { DOCS_JSON_LD } from "@/lib/voiceAiAuditJsonLd";

const page = MARKETING_PAGES.documentation;

export const metadata = marketingPageMetadata("documentation");

const DOCS_HUB_ITEMS = [
  { name: "AI Voice Recruiter", href: "/ai-voice-recruiter" },
  { name: "Voice AI platform", href: "/platform/voice-ai" },
  { name: "AI voice interviews", href: "/capabilities/ai-voice-interviews" },
  { name: "AI interview scheduling", href: "/capabilities/ai-interview-scheduling" },
  { name: "Candidate outreach", href: "/capabilities/ai-candidate-outreach" },
  { name: "ATS & integrations overview", href: "/platform" },
  { name: "Sourcing", href: "/sourcing" },
  { name: "Contact support", href: "/contact" },
] as const;

export default function DocsPage() {
  return (
    <>
      <JsonLd data={DOCS_JSON_LD as unknown as Record<string, unknown>} />
      <MarketingPageShell
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        aiAskTopic="Huntlo documentation"
        aiAskPrompt="Where can I find Huntlo docs for AI voice agents, call flows, telephony, ATS integrations, sourcing, outreach and workspace admin?"
      >
        <div className="mt-8 space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-[#141b2b]">Voice agents</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#434654]">
              Set up AI voice agents for screening, scheduling and follow-up calls. Start with the{" "}
              <Link href="/ai-voice-recruiter" className="font-medium text-[#0050cb] hover:underline">
                AI Voice Recruiter
              </Link>{" "}
              overview and the{" "}
              <Link href="/platform/voice-ai" className="font-medium text-[#0050cb] hover:underline">
                Voice AI platform
              </Link>{" "}
              for telephony, call flows and languages.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-[#141b2b]">Integrations & API</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#434654]">
              Connect Huntlo to your ATS and recruiting stack from the{" "}
              <Link href="/platform" className="font-medium text-[#0050cb] hover:underline">
                platform
              </Link>{" "}
              hub. For product questions while docs expand,{" "}
              <Link href="/contact" className="font-medium text-[#0050cb] hover:underline">
                contact sales or support
              </Link>
              .
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-[#141b2b]">Sourcing & outreach</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#434654]">
              {DOCS_HUB_ITEMS.slice(0, 5).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="font-medium text-[#0050cb] hover:underline">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-[#141b2b]">Workspace admin</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#434654]">
              Manage workspace settings, roles and operational controls as docs expand. Until dedicated
              admin guides ship,{" "}
              <Link href="/contact" className="font-medium text-[#0050cb] hover:underline">
                contact support
              </Link>{" "}
              for setup help.
            </p>
          </section>
        </div>
      </MarketingPageShell>
    </>
  );
}
