
import type { Metadata } from "next";
import ContactPage from "../components/Contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact",

  description:
    "Get in touch with Ashwani Shukla about full-time Front-End, WordPress or Shopify developer roles.",

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contact Ashwani Shukla | Front-End Developer",
    description:
      "Hiring for a Front-End, WordPress or Shopify developer role? Get in touch with Ashwani Shukla.",
    url: "/contact",
    type: "website",
  },
};

export default function Contact() {
  return <ContactPage />;
}
