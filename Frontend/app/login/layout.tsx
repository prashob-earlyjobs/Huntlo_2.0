import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";
import { webPageGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const LOGIN_SCHEMA_NAME = "Huntlo Login";
const LOGIN_DESCRIPTION =
  "Log in to Huntlo to manage AI voice agents, screening calls, transcripts and hiring workflows.";
const pageUrl = absoluteUrl("/login");

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Huntlo Login | AI Voice Agents for Hiring",
    description: LOGIN_DESCRIPTION,
    ogImage: OG_IMAGES.loginVoice,
    ogImageAlt: "Huntlo Login | AI Voice Agents for Hiring",
    path: "/login",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={webPageGraphJsonLd({
          pageId: `${pageUrl}#webpage`,
          url: pageUrl,
          name: LOGIN_SCHEMA_NAME,
          description: LOGIN_DESCRIPTION,
          breadcrumbs: [
            { name: "Home", item: absoluteUrl("/") },
            { name: LOGIN_SCHEMA_NAME, item: pageUrl },
          ],
        })}
      />
      {children}
    </>
  );
}
