import type { MetadataRoute } from "next";

// This site must NOT appear in search results. That is done by the "noindex"
// tag (app/layout.tsx) and header (next.config.ts), not here.
// Do not change this to "disallow": Google would then be unable to read the
// noindex instruction and could keep showing the address in results.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" } };
}
