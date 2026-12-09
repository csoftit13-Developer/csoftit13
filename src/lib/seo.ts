import { cache } from "react";
import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { prisma } from "./prisma";
import { getWebsiteSettings } from "./cms";

const getSeoForPage = cache(
  unstable_cache(
    async (pageKey: string) => {
      return prisma.sEOSettings.findUnique({ where: { pageKey } }).catch(() => null);
    },
    ["cms-seo-by-page"],
    { revalidate: 300, tags: ["cms"] }
  )
);

export async function buildPageMetadata(
  pageKey: string,
  fallback: { title: string; description: string; path?: string }
): Promise<Metadata> {
  const [seo, settings] = await Promise.all([
    getSeoForPage(pageKey),
    getWebsiteSettings().catch(() => null),
  ]);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const title = seo?.pageTitle || fallback.title;
  const description = seo?.metaDescription || fallback.description;
  const ogTitle = seo?.ogTitle || title;
  const ogDescription = seo?.ogDescription || description;
  const ogImage = seo?.ogImageUrl || settings?.ogImageUrl || "/assets/social/og-image.png";
  const canonical =
    seo?.canonicalUrl || (fallback.path ? `${siteUrl}${fallback.path}` : siteUrl);

  return {
    title,
    description,
    keywords: seo?.keywords
      ? seo.keywords.split(",").map((k) => k.trim()).filter(Boolean)
      : undefined,
    robots: seo?.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    alternates: { canonical },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      siteName: settings?.brandName || "CSoft IT Solutions",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}
