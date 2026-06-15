import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface SeoParams {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
  noIndex?: boolean;
  keywords?: string[];
}

/**
 * Builds a complete, consistent `Metadata` object (Open Graph + Twitter cards
 * + canonical) for any page. Pages call this in their `generateMetadata`.
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  path = "/",
  noIndex = false,
  keywords = [],
}: SeoParams = {}): Metadata {
  const fullTitle = title
    ? `${title} • ${siteConfig.name}`
    : `${siteConfig.name} — ${siteConfig.tagline}`;
  const url = new URL(path, siteConfig.url).toString();
  const ogImageUrl = new URL(image, siteConfig.url).toString();

  return {
    title: fullTitle,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
      creator: "@apexarena",
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
