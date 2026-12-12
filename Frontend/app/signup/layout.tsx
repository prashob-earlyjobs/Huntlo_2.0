import type { Metadata } from "next";

import { buildPageMetadata, OG_IMAGES } from "@/lib/siteMetadata";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Sign Up for Huntlo",
    description:
      "Create your Huntlo account and start a free 7-day trial of AI voice agents for hiring.",
    ogImage: OG_IMAGES.signupVoice,
    ogImageAlt: "Sign Up for Huntlo",
    path: "/signup",
  }),
  robots: {
    index: false,
    follow: true,
  },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
