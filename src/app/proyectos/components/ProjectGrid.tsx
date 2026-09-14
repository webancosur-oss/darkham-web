"use client";

import ProjectCard from "./ProjectCard";
import styles from "./ProjectGrid.module.css";

interface Project {
  slug: string;
  title: string;
  location: string;
  year: string;
  category: string;
  image: string;
  featured?: boolean;
}

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({
  projects,
}: ProjectGridProps) {
  if (!projects || projects.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No se encontraron proyectos en esta categoría.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {projects.map((project) => (
        <article
          key={project.slug}
          className={styles.item}
        >
          <ProjectCard project={project} />
        </article>
      ))}
    </div>
  );
}