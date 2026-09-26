"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: {
    slug: string;
    title: string;
    location: string;
    year: string;
    category: string;
    image: string;
  };
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <Link
      href={`/proyectos/${project.slug}`}
      className={styles.card}
      aria-label={`Ver proyecto ${project.title}`}
    >
      <div className={styles.imageWrapper}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          loading="eager"          
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
        />

        <div className={styles.overlay} />

        <div className={styles.top}>
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <div className={styles.bottom}>
          <div className={styles.info}>
            <h3>{project.title}</h3>
            <p>{project.location}</p>
          </div>

          <span className={styles.arrow} aria-hidden="true">
            <ArrowUpRight
              size={17}
              strokeWidth={1.4}
            />
          </span>
        </div>
      </div>
    </Link>
  );
}