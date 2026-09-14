"use client";

import {
  Crosshair,
  Lightbulb,
  Flame,
  ShieldCheck,
  Handshake,
} from "lucide-react";

import { ScrollAnimationTrigger } from "@/components/ui/scroll-animation-trigger";
import styles from "./ValuesSection.module.css";

const values = [
  {
    title: "Coherencia y precisión",
    description:
      "Nos comprometemos a entregar la máxima calidad en cada diseño.",
    variant: "light",
    delay: 0,
    Icon: Crosshair,
  },
  {
    title: "Innovación constante",
    description:
      "Adaptación a nuevas metodologías (BIM), tecnologías y materiales.",
    variant: "dark",
    delay: 0.08,
    Icon: Lightbulb,
  },
  {
    title: "Pasión",
    description:
      "Dedicación y entusiasmo para superar expectativas.",
    variant: "cream",
    delay: 0.16,
    Icon: Flame,
  },
  {
    title: "Integridad",
    description:
      "Transparencia y cumplimiento de compromisos.",
    variant: "green",
    delay: 0.24,
    Icon: ShieldCheck,
  },
  {
    title: "Servicio",
    description:
      "Servicio cercano y adaptado a cada cliente.",
    variant: "gray",
    delay: 0.32,
    Icon: Handshake,
  },
];

export default function ValuesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.noise} aria-hidden="true" />

      <div className={styles.container}>
        <ScrollAnimationTrigger
          effect="fade"
          threshold={0.12}
          duration={0.9}
          once
          className={styles.introAnimation}
        >
          <div className={styles.intro}>
            <h2 className={styles.title}>
              Lo que guía
              <br />
              <span>cada decisión.</span>
            </h2>

            <p className={styles.description}>
              Principios que atraviesan nuestra forma de pensar,
              diseñar y desarrollar arquitectura.
            </p>
          </div>
        </ScrollAnimationTrigger>

        <div className={styles.cards}>
          {values.map((value) => {
            const Icon = value.Icon;

            return (
              <ScrollAnimationTrigger
                key={value.title}
                effect="fade"
                threshold={0.1}
                duration={0.75}
                delay={value.delay}
                once
                className={styles.cardWrapper}
              >
                <article
                  className={`${styles.card} ${styles[value.variant]}`}
                >
                  <div className={styles.cardContent}>
                    <div className={styles.iconBox}>
                      <Icon
                        size={25}
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                    </div>

                    <h3>{value.title}</h3>

                    <p>{value.description}</p>
                  </div>
                </article>
              </ScrollAnimationTrigger>
            );
          })}
        </div>
      </div>
    </section>
  );
}