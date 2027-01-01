import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const origin = "https://susatwikmanuri.vercel.app";
const description =
  "Susatwik Manuri is a full-stack and AI developer pursuing B.Tech Computer Science and Engineering at SASI Institute of Technology and Engineering (2027). Explore AI agents, web applications and software engineering projects.";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Susatwik Manuri | Full-Stack & AI Developer",
    template: "%s | Susatwik Manuri",
  },
  description,
  applicationName: "Susatwik Manuri Portfolio",
  authors: [{ name: "Susatwik Manuri", url: origin }],
  keywords: [
    "Susatwik Manuri",
    "Susatwik Manuri Portfolio",
    "AI Developer",
    "Generative AI Developer",
    "Full-Stack Developer",
    "Software Engineer",
    "AI Agent Developer",
    "SASI Institute of Technology and Engineering",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: origin,
    siteName: "Susatwik Manuri",
    title: "Susatwik Manuri | Full-Stack & AI Developer",
    description,
    locale: "en_IN",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Susatwik Manuri — Full-Stack and AI Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Susatwik Manuri | Full-Stack & AI Developer",
    description,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": origin + "/#person",
      name: "Susatwik Manuri",
      givenName: "Susatwik",
      familyName: "Manuri",
      url: origin,
      image: origin + "/s.jpeg",
      jobTitle: "Full-Stack and AI Developer",
      description: "B.Tech Computer Science and Engineering student, expected graduation May 2027.",
      email: "mailto:sathwvikmanuri@gmail.com",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "SASI Institute of Technology and Engineering",
      },
      sameAs: [
        "https://github.com/susatwik",
        "https://www.linkedin.com/in/susatwik/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": origin + "/#website",
      url: origin,
      name: "Susatwik Manuri Portfolio",
      description,
      inLanguage: "en-IN",
      author: { "@id": origin + "/#person" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
