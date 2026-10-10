import type { Metadata } from "next";

import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Proyectos de arquitectura",
  description:
    "Portafolio de Studio Darkham: edificios multifamiliares, casas, lotizaciones y resorts diseñados en Huancayo, Concepción y Junín.",
  path: "/proyectos",
  image: "/portafolio/edificios/distrito_sc/escena4.png",
});

export default function ProyectosLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
