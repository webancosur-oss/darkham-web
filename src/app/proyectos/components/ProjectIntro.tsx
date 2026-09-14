interface ProjectIntroProps {
  project: {
    description: string;
    concept: string;
    location: string;
    year: string;
    category: string;
    type: string;
    area: string;
    status: string;
    architect?: string;
    client?: string;
    program?: string;
  };
}

import styles from "./ProjectIntro.module.css";

export default function ProjectIntro({
  project,
}: ProjectIntroProps) {
  const details = [
    ["Ubicación", project.location],
    ["Año", project.year],
    ["Categoría", project.category],
    ["Tipo", project.type],
    ["Área", project.area],
    ["Estado", project.status],
    ["Arquitectura", project.architect],
    ["Cliente", project.client],
  ].filter((item) => item[1]);

  return (
    <section className={styles.section}>
      <div className={styles.description}>
        <span className={styles.label}>El proyecto</span>

        <h2>{project.description}</h2>
      </div>

      <div className={styles.content}>
        <div className={styles.concept}>
          <span className={styles.label}>Concepto</span>

          <p>{project.concept}</p>
        </div>

        <div className={styles.details}>
          {details.map(([label, value]) => (
            <div className={styles.detail} key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}