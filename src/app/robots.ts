import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-config";

const PUBLIC_CRAWL_RULE = {
  allow: "/",
  disallow: ["/api/"],
};

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");

  if (process.env.VERCEL_ENV === "preview") {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      { userAgent: "Googlebot", ...PUBLIC_CRAWL_RULE },
      { userAgent: "Bingbot", ...PUBLIC_CRAWL_RULE },
      { userAgent: "OAI-SearchBot", ...PUBLIC_CRAWL_RULE },
      { userAgent: "ChatGPT-User", ...PUBLIC_CRAWL_RULE },
      { userAgent: "PerplexityBot", ...PUBLIC_CRAWL_RULE },
      { userAgent: "Claude-SearchBot", ...PUBLIC_CRAWL_RULE },
      { userAgent: "Claude-User", ...PUBLIC_CRAWL_RULE },
      { userAgent: "GPTBot", ...PUBLIC_CRAWL_RULE },
      { userAgent: "Applebot", ...PUBLIC_CRAWL_RULE },
      { userAgent: "*", ...PUBLIC_CRAWL_RULE },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
