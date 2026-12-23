
import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/ui/BackToTop";
import { SITE_URL, YEARS_EXPERIENCE } from "./data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  weight: ["600", "700"],
  variable: "--font-poppins",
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

  keywords: [
    "Ashwani Shukla",
    "Front-End Developer",
    "React Developer",
    "Next.js Developer",
    "WordPress Developer",
    "Shopify Developer",
    "Elementor Developer",
    "WooCommerce Developer",
    "Front-End Developer Delhi",
  ],

  authors: [
    {
      name: "Ashwani Shukla",
      url: SITE_URL,
    },
  ],

  creator: "Ashwani Shukla",
  publisher: "Ashwani Shukla",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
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
        className={`${inter.variable} ${poppins.variable} antialiased`}
      >
        <Header />
        <main className="pt-[73px]">{children}</main>
        <Footer />

        <BackToTop />
      </body>
    </html>
  );
}
