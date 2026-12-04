// ============================================================
// ROOT LAYOUT
// ============================================================

import type { Metadata, Viewport } from "next";
import { cache } from "react";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { PageTransition } from "@/components/layout/PageTransition";
import { SkipToContent } from "@/components/ui/SkipToContent";
import { AdminShortcut } from "@/components/admin/AdminShortcut";
import { loadAdminDataServer } from "@/lib/admin-data-server";
import { DEFAULT_PERSONAL, DEFAULT_SETTINGS } from "@/content/defaults";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ingabadefrancois.vercel.app";

// Use system font stacks to avoid Google Fonts network issues during build
const syne = {
  variable: "--font-display",
  className: "font-display",
};

const dmSans = {
  variable: "--font-body",
  className: "font-sans",
};

const jetbrainsMono = {
  variable: "--font-mono",
  className: "font-mono",
};

const getSiteData = cache(async () => {
  const adminData = await loadAdminDataServer();

  return {
    personal: {
      ...DEFAULT_PERSONAL,
      ...adminData.personal,
    },
    settings: {
      ...DEFAULT_SETTINGS,
      ...adminData.settings,
    },
  };
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  const { personal, settings } = await getSiteData();
  const siteName = settings.seo?.siteName || personal.name;
  const defaultTitle =
    settings.seo?.defaultTitle || `${personal.name} — ${personal.tagline}`;
  const titleTemplate =
    settings.seo?.titleTemplate || `%s | ${personal.name}`;
  const description = settings.seo?.description || personal.bio;
  const ogImage = settings.seo?.ogImage || "/photo.png";
  const twitterHandle = settings.seo?.twitterHandle || "@francoisleking";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: defaultTitle,
      template: titleTemplate,
    },
    description: personal.bio,
    keywords: [
      "développeur fullstack",
      "React",
      "Next.js",
      "Python",
      "Django",
      "Cameroun",
      "portfolio",
    ],
    authors: [{ name: personal.name, url: SITE_URL }],
    creator: personal.name,
    alternates: {
      canonical: SITE_URL,
    },
    icons: {
      icon: "/photo.png",
    },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: SITE_URL,
      siteName,
      title: defaultTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${personal.name} — Portfolio`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description,
      images: [ogImage],
      creator: twitterHandle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { personal } = await getSiteData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    url: SITE_URL,
    email: personal.email,
    jobTitle: personal.tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yaoundé",
      addressCountry: "CM",
    },
    sameAs: personal.socials.map((social) => social.href),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${personal.name} — Portfolio`,
    url: SITE_URL,
    description: personal.bio,
    inLanguage: "fr-FR",
    publisher: {
      "@type": "Person",
      name: personal.name,
      url: SITE_URL,
    },
  };

  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="antialiased font-sans">
        <SkipToContent />
        <AdminShortcut />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <PageTransition>{children}</PageTransition>
        </ThemeProvider>
      </body>
    </html>
  );
}
