import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import styles from "./ProjectHero.module.css";

interface ProjectHeroProps {
  project: {
    title: string;
    image: string;
  };
}

export default function ProjectHero({
  project,
}: ProjectHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.imageWrapper}>
        <Image
          src={project.image}
          alt={`${project.title} — Studio Darkham`}
          fill
          priority
          
          sizes="100vw"
          className={styles.image}
        />

        <div className={styles.overlay} />

        {/* Volver */}
        <Link
          href="/proyectos"
          className={styles.back}
          aria-label="Volver a proyectos"
        >
          <span className={styles.backIcon}>
            <ArrowLeft
              size={14}
              strokeWidth={1.3}
              aria-hidden="true"
            />
          </span>

          <span>Proyectos</span>
        </Link>

        {/* Nombre del proyecto */}
        <div className={styles.projectTitle}>
          <div className={styles.titleClip}>
            <h1>{project.title}</h1>
          </div>
        </div>
      </div>
    </section>
  );
}