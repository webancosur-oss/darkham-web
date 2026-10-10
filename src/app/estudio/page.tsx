import StudioHero from "./components/StudioHero";
import StudioAbout from "./components/StudioAbout";
import StudioPeople from "./components/StudioPeople";
import StudioApproach from "./components/StudioApproach";
import styles from "./page.module.css";

import type { Metadata } from "next";

import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Estudio",
  description:
    "Conoce Studio Darkham: estudio de arquitectura contemporánea en Huancayo. Nuestro equipo, enfoque y manera de diseñar espacios con luz, materia y contexto.",
  path: "/estudio",
  image: "/media/about.jpeg",
});

export default function StudioPage() {
  return (
    <main className={styles.page}>
      <StudioHero />
      <StudioAbout />
      <StudioPeople />
      <StudioApproach />
    </main>
  );
}
