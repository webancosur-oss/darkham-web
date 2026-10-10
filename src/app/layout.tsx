import type { Metadata, Viewport } from "next";
import { Oswald } from "next/font/google";

import "./globals.css";

import StudioLoader from "@/components/StudioLoader/StudioLoader";
import StudioNav from "@/components/StudioNav/StudioNav";
import StudioSideRail from "@/components/studioRetail/StudioSideRail";
import FooterDarkham from "@/components/Footer/Footer";
import JsonLd from "@/components/JsonLd/JsonLd";
import {
  organizationJsonLd,
  siteConfig,
  websiteJsonLd,
} from "@/lib/site";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | Darkham Arquitectura",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  category: "Arquitectura",
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 736,
        height: 412,
        alt: "Darkham — Estudio de Arquitectura",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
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
  other: {
    "geo.region": "PE-JUN",
    "geo.placename": "Huancayo",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5fbf6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={oswald.variable}>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <StudioLoader />
        <StudioSideRail />
        <StudioNav />
        {children}
        <FooterDarkham />
      </body>
    </html>
  );
}