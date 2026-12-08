import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-config";
import { PUBLISHED_ARTICLES } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const homeLastModified = new Date(SITE_CONFIG.lastUpdated);
  const privacyLastModified = new Date("2026-12-03");

  const staticRoutes: MetadataRoute.Sitemap = [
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

  const articleRoutes: MetadataRoute.Sitemap =
    PUBLISHED_ARTICLES.length > 0
      ? [
          {
            url: `${baseUrl}/insights`,
            lastModified: homeLastModified,
            changeFrequency: "weekly",
            priority: 0.7,
          },
          ...PUBLISHED_ARTICLES.map((article) => ({
            url: `${baseUrl}/insights/${article.slug}`,
            lastModified: new Date(article.publishedAt),
            changeFrequency: "monthly" as const,
            priority: 0.7,
          })),
        ]
      : [];

  return [...staticRoutes, ...articleRoutes];
}
