import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SplashCursor from "../components/SplashCursor";
import PortfolioIntro from "../components/ui/PortfolioIntro";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Susatwik Manuri | B.Tech CSE Student & Software Developer",
  description:
    "Official portfolio of Susatwik Manuri (Manuri Susatwik / M. Susatwik), B.Tech Computer Science and Engineering student at Sasi Institute of Technology and Engineering (SITE), Tadepalligudem, Andhra Pradesh. View projects, skills, and contact links.",
  keywords: [
    "Susatwik Manuri",
    "Manuri Susatwik",
    "Susatwik",
    "M. Susatwik",
    "M Susatwik",
    "Susatwik M",
    "Sasi Institute of Technology and Engineering",
    "Veerampalem",
    "Tadepalligudem",
    "Andhra Pradesh",
    "Software Developer",
    "AI Developer",
  ],
  authors: [{ name: "Susatwik Manuri" }],
  alternates: {
    canonical: "https://susatwikmanuri.vercel.app/",
  },
  openGraph: {
    type: "profile",
    title: "Susatwik Manuri | Software & AI Developer",
    description:
      "Official portfolio of Susatwik Manuri, B.Tech CSE student at Sasi Institute of Technology and Engineering, Tadepalligudem.",
    url: "https://susatwikmanuri.vercel.app/",
    images: [
      {
        url: "https://susatwikmanuri.vercel.app/s.jpeg",
      },
    ],
  },
  // Google Search Console Verification (uncomment and replace with your meta tag code)
  // verification: {
  //   google: "PASTE_CODE_HERE",
  // },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: [
      {
        rel: "icon",
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/android-chrome-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/android-chrome-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Susatwik Manuri",
  givenName: "Susatwik",
  familyName: "Manuri",
  url: "https://susatwikmanuri.vercel.app/",
  image: "https://susatwikmanuri.vercel.app/s.jpeg",
  jobTitle: "B.Tech CSE Student & Full-Stack / AI Developer",
  email: "mailto:sathwvikmanuri@gmail.com",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sasi Institute of Technology and Engineering",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tadepalligudem",
      addressRegion: "Andhra Pradesh",
      addressCountry: "India",
    },
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "3-91/1, Near ZP High School, Veerampalem",
    addressLocality: "Tadepalligudem",
    addressRegion: "Andhra Pradesh",
    addressCountry: "India",
  },
  sameAs: [
    "https://www.linkedin.com/in/susatwik/",
    "https://github.com/susatwik",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <PortfolioIntro />
        <SplashCursor />
        {children}
      </body>
    </html>
  );
}
