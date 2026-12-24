
import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/ui/BackToTop";
import { SITE_URL, YEARS_EXPERIENCE } from "./data/profile";

const body = Funnel_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const display = Funnel_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Ashwani Shukla | Sr. Frontend Developer",
    template: "%s | Ashwani Shukla",
  },

  description: `Ashwani Shukla is a Sr. Frontend Developer in Rohini, Delhi, with ${YEARS_EXPERIENCE} years of experience in WordPress, Shopify, WooCommerce, React.js and Next.js. Open to full-time opportunities.`,

  verification: {
    google: "2pQR60GtHFhoVuyHtimQWkAU5ektx67N4br2xDPNK40",
  },

  applicationName: "Ashwani Shukla Portfolio",

  authors: [
    {
      name: "Ashwani Shukla",
      url: SITE_URL,
    },
  ],

  creator: "Ashwani Shukla",
  publisher: "Ashwani Shukla",

  // Keep the whole site out of Google and other search engines.
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    noimageindex: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Ashwani Shukla Portfolio",
    title: "Ashwani Shukla | Sr. Frontend Developer",
    description:
      "Sr. Frontend Developer in Rohini, Delhi, working with WordPress, Shopify, React.js and Next.js. Explore my projects and experience. Open to full-time opportunities.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ashwani Shukla | Sr. Frontend Developer",
    description: `Sr. Frontend Developer with ${YEARS_EXPERIENCE} years of experience, open to full-time opportunities.`,
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        suppressHydrationWarning
        className={`${body.variable} ${display.variable} antialiased`}
      >
        <Header />
        <main className="pt-[72px]">{children}</main>
        <Footer />

        <BackToTop />
      </body>
    </html>
  );
}
