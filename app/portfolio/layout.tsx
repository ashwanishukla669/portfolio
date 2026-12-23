
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Development Portfolio",

  description:
      "Explore Ashwani Shukla's web development portfolio featuring WordPress websites, Shopify stores, React.js, Next.js and custom frontend projects.",

  alternates: {
    canonical: "/portfolio",
  },

  openGraph: {
    title: "Web Development Portfolio | Ashwani Shukla",
    description:
      "Explore Ashwani Shukla's web development portfolio featuring WordPress websites, Shopify stores, React.js, Next.js and custom frontend projects.",
    url: "/portfolio",
    type: "website",
  },
};

export default function PortfolioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
