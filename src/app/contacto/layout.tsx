import type { Metadata } from "next";

import JsonLd from "@/components/JsonLd/JsonLd";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contacto",
  description:
    "Contacta a Darkham, estudio de arquitectura en Av. San Carlos 1481, Huancayo. Cuéntanos tu proyecto por formulario, WhatsApp o correo.",
  path: "/contacto",
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: absoluteUrl("/contacto"),
  name: "Contacto — Darkham",
  about: { "@id": organizationId },
};

export default function ContactoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <JsonLd data={contactJsonLd} />
      {children}
    </>
  );
}
