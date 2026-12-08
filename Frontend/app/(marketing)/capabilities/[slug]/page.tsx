import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CapabilityDetailPage } from "@/components/landing/capabilities/CapabilityDetailPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { CAPABILITIES_PATH } from "@/lib/capabilities";
import { CAPABILITY_PAGES, capabilityPath, getCapabilityPage } from "@/lib/capabilityPages";
import { breadcrumbJsonLd, faqPageJsonLd, voiceProductGraphJsonLd, webPageJsonLd } from "@/lib/jsonLd";
import { absoluteOgImage, absoluteUrl, OG_IMAGES, SITE_URL } from "@/lib/siteMetadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CAPABILITY_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getCapabilityPage(slug);
  if (!page) {
    return { title: "Capability not found | Huntlo" };
  }
  const url = absoluteUrl(capabilityPath(page.slug));
  const imagePath = page.seo.ogImage || OG_IMAGES.platform;
  const imageUrl = absoluteOgImage(imagePath);
  const imageAlt = page.seo.ogImageAlt || page.seo.ogTitle;
  return {
    title: { absolute: page.seo.title },
    description: page.seo.description,
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: page.seo.ogTitle,
      description: page.seo.ogDescription,
      url,
      siteName: "Huntlo",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.seo.ogTitle,
      description: page.seo.ogDescription,
      images: [imageUrl],
    },
  };
}

export default async function CapabilityPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getCapabilityPage(slug);
  if (!page) {
    notFound();
  }

  const path = capabilityPath(page.slug);
  const pageUrl = absoluteUrl(path);
  const imagePath = page.seo.ogImage || OG_IMAGES.platform;

  const jsonLdBlocks: Record<string, unknown>[] =
    slug === "ai-voice-interviews"
      ? [
          voiceProductGraphJsonLd({
            pageId: `${SITE_URL}/capabilities/ai-voice-interviews#webpage`,
            url: `${SITE_URL}/capabilities/ai-voice-interviews`,
            name: "AI Voice Interviews for Candidate Screening",
            description: page.seo.description,
            breadcrumbs: [
              { name: "Home", item: `${SITE_URL}/` },
              { name: "Capabilities", item: `${SITE_URL}/capabilities` },
              {
                name: "AI Voice Interviews for Candidate Screening",
                item: `${SITE_URL}/capabilities/ai-voice-interviews`,
              },
            ],
          }),
          faqPageJsonLd(page.faqs),
        ]
      : [
          webPageJsonLd({
            name: page.seo.title,
            description: page.seo.description,
            url: pageUrl,
            primaryImageOfPage: imagePath,
            aboutName: page.name,
            aboutSoftware: true,
          }),
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "Capabilities", href: CAPABILITIES_PATH },
            { name: page.name, href: path },
          ]),
          faqPageJsonLd(page.faqs),
        ];

  return (
    <>
      <JsonLd data={jsonLdBlocks} />
      <CapabilityDetailPage page={page} />
    </>
  );
}
