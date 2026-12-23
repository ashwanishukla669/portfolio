import type { MetadataRoute } from "next";
import { SITE_URL } from "./data/profile";

// Public site: search engines may crawl every page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
