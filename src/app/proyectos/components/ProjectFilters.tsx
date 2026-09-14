"use client";

import styles from "./ProjectFilters.module.css";

interface ProjectFiltersProps {
  categories: readonly string[];
  activeCategory: string;
  onChange: (category: string) => void;
}

export default function ProjectFilters({
  categories,
  activeCategory,
  onChange,
}: ProjectFiltersProps) {
  return (
    <div className={styles.filters} role="tablist">
      {categories.map((category) => {
        const active = category === activeCategory;

        return (
          <button
            key={category}
            type="button"
            className={`${styles.filter} ${
              active ? styles.active : ""
            }`}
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