
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Set the correct Turbopack workspace root.
  turbopack: {
    root: process.cwd(),
  },

  // The site is one page now; old addresses go to the matching section.
  async redirects() {
    return [
      { source: "/portfolio", destination: "/#work", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },

  // Keep every URL (pages, images and the resume PDF) out of search engines.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive, noimageindex",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
