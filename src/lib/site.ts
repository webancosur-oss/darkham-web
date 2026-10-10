import type { Metadata } from "next";

// Configuración central de SEO / GEO.
// Define NEXT_PUBLIC_SITE_URL en producción con el dominio real.
export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://darkham.pe").replace(
    /\/$/,
    ""
  ),
  name: "Darkham",
  legalName: "Studio Darkham",
  title: "Darkham — Estudio de Arquitectura en Huancayo",
  description:
    "Darkham es un estudio de arquitectura en Huancayo, Perú. Diseñamos edificios multifamiliares, viviendas, lotizaciones y proyectos inmobiliarios, con visualización 3D y anteproyectos.",
  locale: "es_PE",
  ogImage: "/media/purpose-horizontal.jpeg",
  logo: "/brand/darkham-logo.svg",
  email: "darkham.arquitectura@gmail.com",
  phone: "+51966253873",
  address: {
    streetAddress: "Av. San Carlos 1481, cuadra 14",
    addressLocality: "Huancayo",
    addressRegion: "Junín",
    addressCountry: "PE",
  },
  areaServed: ["Huancayo", "Junín", "Perú"],
  sameAs: [
    "https://www.instagram.com/darkhamstudio",
    "https://www.facebook.com/darkhamstudio",
    "https://www.tiktok.com/@darkhamstudio_",
  ],
  keywords: [
    "estudio de arquitectura",
    "arquitectos en Huancayo",
    "arquitectura Huancayo",
    "diseño arquitectónico Junín",
    "proyectos inmobiliarios Huancayo",
    "edificios multifamiliares",
    "diseño de viviendas",
    "lotizaciones",
    "visualización 3D",
    "renders arquitectónicos",
    "anteproyectos",
    "Darkham",
  ],
};

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${encodeURI(normalized)}`;
}

// Serializa JSON-LD escapando "<" para evitar inyección de HTML.
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export const organizationId = `${siteConfig.url}/#organization`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": organizationId,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  logo: absoluteUrl(siteConfig.logo),
  image: absoluteUrl(siteConfig.ogImage),
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  address: { "@type": "PostalAddress", ...siteConfig.address },
  areaServed: siteConfig.areaServed.map((name) => ({
    "@type": "Place",
    name,
  })),
  knowsAbout: [
    "Arquitectura",
    "Diseño arquitectónico",
    "Proyectos inmobiliarios",
    "Vivienda multifamiliar",
    "Vivienda unifamiliar",
    "Lotizaciones",
    "Visualización 3D",
    "Anteproyectos arquitectónicos",
  ],
  sameAs: siteConfig.sameAs,
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteConfig.name,
  description: siteConfig.description,
  inLanguage: "es-PE",
  publisher: { "@id": organizationId },
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
};

// Metadata completa por página: canonical + Open Graph + Twitter.
// (openGraph/twitter de una página reemplazan por completo los del layout).
export function pageMetadata({
  title,
  description,
  path,
  image = siteConfig.ogImage,
  imageAlt = title,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | Darkham Arquitectura`;

  return {
    // absolute: evita depender de qué layout define el template.
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
