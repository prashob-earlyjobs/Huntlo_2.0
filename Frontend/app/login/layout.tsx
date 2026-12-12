import type { Metadata } from "next";

import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Log In to Huntlo",
    description: "Log in to your Huntlo workspace.",
    ogImage: OG_IMAGES.loginVoice,
    ogImageAlt: "Log In to Huntlo",
    path: "/login",
  }),
  robots: {
    index: false,
    follow: true,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
