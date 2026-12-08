
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Featured Projects",

  description:
    "Selected WordPress, Shopify, React.js and Next.js projects by Ashwani Shukla, with the role played and technologies used on each.",

  alternates: {
    canonical: "/portfolio",
  },

  openGraph: {
    title: "Featured Projects | Ashwani Shukla",
    description:
      "Selected WordPress, Shopify, React.js and Next.js projects by Ashwani Shukla.",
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
