
import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";
import { Sidebar } from "./components/Sidebar";
import MobileNavbar from "./components/MobileNavbar";
import { BackToTop } from "./components/ui/BackToTop";
import { YEARS_EXPERIENCE } from "./data/profile";

const siteUrl = "https://ashwanidev.vercel.app";

const lato = Lato({
  weight: ["400", "700", "900"],
  variable: "--font-lato",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Ashwani Shukla | Senior Front-End Engineer",
    template: "%s | Ashwani Shukla",
  },

  description: `Ashwani Shukla is a Senior Front-End Engineer with ${YEARS_EXPERIENCE} years of experience in React.js, Next.js, WordPress and Shopify. Currently looking for full-time opportunities.`,

  verification: {
    google: "2pQR60GtHFhoVuyHtimQWkAU5ektx67N4br2xDPNK40",
  },

  applicationName: "Ashwani Shukla Portfolio",

  keywords: [
    "Ashwani Shukla",
    "Front-End Developer",
    "Senior Front-End Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "WordPress Developer",
    "Shopify Developer",
    "Elementor Developer",
    "WooCommerce Developer",
    "Front-End Developer Delhi",
  ],

  authors: [
    {
      name: "Ashwani Shukla",
      url: siteUrl,
    },
  ],

  creator: "Ashwani Shukla",
  publisher: "Ashwani Shukla",

  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Ashwani Shukla Portfolio",
    title: "Ashwani Shukla | Senior Front-End Engineer",
    description:
      "Senior Front-End Engineer specializing in React.js, Next.js, WordPress and Shopify. Explore my projects and experience. Open to full-time opportunities.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ashwani Shukla | Senior Front-End Engineer",
    description: `Senior Front-End Engineer with ${YEARS_EXPERIENCE} years of experience, open to full-time opportunities.`,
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
        className={`${lato.variable} antialiased`}
      >
        <div className="flex flex-col lg:flex-row min-h-[calc(100vh-70px)] lg:min-h-screen pt-[70px] lg:pt-0">
          <div className="hidden lg:flex">
            <Sidebar />
          </div>

          {/* Mobile Navbar */}
          <div className="lg:hidden flex">
            <MobileNavbar />
          </div>

          <main className="bg-[#111821] flex-1">
            <div className="lg:max-w-[1140px] 2xl:max-w-[1240px] w-full mx-auto px-4 md:px-10">
              {children}
            </div>
          </main>
        </div>

        <BackToTop />
      </body>
    </html>
  );
}
