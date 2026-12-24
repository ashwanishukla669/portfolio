
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Set the correct Turbopack workspace root.
  turbopack: {
    root: process.cwd(),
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
