"use client";

import { useMemo, useState } from "react";

import ProjectFilters from "./components/ProjectFilters";
import ProjectGrid from "./components/ProjectGrid";

import {
  projectCategories,
  projects,
} from "./components/ProjectData";

import styles from "./ProjectsPage.module.css";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Todos") {
      return projects;
    }

    return projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <div className={styles.headerTop}>
          <span className={styles.eyebrow}>
            Studio Darkham / Proyectos
          </span>

          <span className={styles.count}>
            {filteredProjects.length
              .toString()
              .padStart(2, "0")}{" "}
            proyectos
          </span>
        </div>

        <div className={styles.heading}>
          <h1>
            Arquitectura
            <br />
            que permanece.
          </h1>

          <p>
            Una selección de proyectos que exploran la relación
            entre espacio, materia, luz y contexto.
          </p>
        </div>

        <div className={styles.filtersWrapper}>
          <ProjectFilters
            categories={projectCategories}
            activeCategory={activeCategory}
            onChange={setActiveCategory}
          />
        </div>
      </section>

      <section className={styles.projects}>
        <ProjectGrid projects={filteredProjects} />
      </section>
    </main>
  );
}