import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";

import SiteFrame from "@/components/site-frame";
import GitHubStars from "@/components/header/github-stars";
import { Providers } from "@/components/providers";

const spaceGroteskSans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#161412" },
    { media: "(prefers-color-scheme: light)", color: "#f9f7f2" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(config.site),
  alternates: { canonical: "/" },
  title: config.title,
  description: config.description.long,
  keywords: config.keywords,
  authors: [{ name: config.author }],
  openGraph: {
    title: config.title,
    description: config.description.short,
    url: config.site,
    siteName: config.author,
    locale: "en_US",
    images: [
      {
        url: config.ogImg,
        width: 1200,
        height: 630,
        alt: `${config.author} portfolio preview`,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: config.title,
    description: config.description.short,
    images: [config.ogImg],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: config.author,
  url: config.site,
  jobTitle: "International Research Intern",
  description: config.tagline,
  homeLocation: {
    "@type": "Place",
    name: config.location,
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "National Formosa University",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "State Polytechnic of Malang",
  },
  knowsAbout: [
    "Applied AI",
    "Computer Vision",
    "Industrial Anomaly Detection",
    "Domain Shift",
    "LLM Applications",
    "Software Development",
  ],
  sameAs: [config.social.github, config.social.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={[
        spaceGroteskSans.variable,
        unbounded.variable,
        "font-sans",
      ].join(" ")}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <Providers>
          <SiteFrame githubStars={<GitHubStars className="mr-4" />}>
            {children}
          </SiteFrame>
        </Providers>
      </body>
    </html>
  );
}
