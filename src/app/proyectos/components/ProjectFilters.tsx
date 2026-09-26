"use client";

import styles from "./ProjectFilters.module.css";

interface ProjectFiltersProps {
  categories: readonly string[];
  activeCategory: string;
  onChange: (category: string) => void;
}

const FILTER_ORDER = [
  "Edificios",
  "Casas",
  "Lotizaciones",
  "Resort",
] as const;

export default function ProjectFilters({
  categories,
  activeCategory,
  onChange,
}: ProjectFiltersProps) {
  // Mantiene únicamente los 4 filtros definidos y en el orden correcto
  const orderedCategories = FILTER_ORDER.filter((category) =>
    categories.includes(category)
  );

  return (
    <div className={styles.filters} role="tablist" aria-label="Categorías de proyectos">
      {orderedCategories.map((category) => {
        const active = category === activeCategory;

        return (
          <button
            key={category}
            type="button"
            className={`${styles.filter} ${active ? styles.active : ""}`}
            onClick={() => onChange(category)}
            aria-selected={active}
            role="tab"
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}