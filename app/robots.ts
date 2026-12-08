import type { MetadataRoute } from "next";

// Private site: ask all crawlers (Google, Bing, etc.) not to crawl anything.
// No sitemap is published on purpose.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
