import type { MetadataRoute } from "next";
import { SITE_URL } from "./data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/portfolio", "/contact"].map((path) => ({
    url: new URL(path, SITE_URL).href,
  }));
}
