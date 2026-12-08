import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/JsonLd";
import { webPageGraphJsonLd } from "@/lib/jsonLd";
import { absoluteUrl, buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

const SIGNUP_SCHEMA_NAME = "Start Your Huntlo Free Trial";
const SIGNUP_DESCRIPTION =
  "Start a 7-day free trial of Huntlo AI voice agents. Call, screen and follow up with candidates in Hindi, English and regional languages.";
const pageUrl = absoluteUrl("/signup");

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Start Your Huntlo Free Trial | AI Voice Agents",
    description: SIGNUP_DESCRIPTION,
    ogImage: OG_IMAGES.signupVoice,
    ogImageAlt: "Start Your Huntlo Free Trial | AI Voice Agents",
    path: "/signup",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={webPageGraphJsonLd({
          pageId: `${pageUrl}#webpage`,
          url: pageUrl,
          name: SIGNUP_SCHEMA_NAME,
          description: SIGNUP_DESCRIPTION,
          breadcrumbs: [
            { name: "Home", item: absoluteUrl("/") },
            { name: SIGNUP_SCHEMA_NAME, item: pageUrl },
          ],
        })}
      />
      {children}
    </>
  );
}
