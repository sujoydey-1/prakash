import type { MetadataRoute } from "next";
import { PUBLISHED_ARTICLES } from "@/data/articles";
import { SITE_CONFIG } from "@/data/site-config";

export interface SitemapEntry {
  url: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}

/**
 * Single source of truth for canonical indexable URLs served by
 * both /sitemap.xml and /sitemap.txt using honest static timestamps.
 */
export function getSitemapEntries(): SitemapEntry[] {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const homeLastModified = SITE_CONFIG.lastUpdated;
  const privacyLastModified = "2026-12-03";

  const staticRoutes: SitemapEntry[] = [
    {
      url: `${baseUrl}/`,
      lastModified: homeLastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: privacyLastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  if (PUBLISHED_ARTICLES.length === 0) {
    return staticRoutes;
  }

  return [
    ...staticRoutes,
    {
      url: `${baseUrl}/insights`,
      lastModified: homeLastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...PUBLISHED_ARTICLES.map((article) => ({
      url: `${baseUrl}/insights/${article.slug}`,
      lastModified: article.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
