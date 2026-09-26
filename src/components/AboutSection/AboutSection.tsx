"use client";

import Image from "next/image";

import { ScrollAnimationTrigger } from "@/components/ui/scroll-animation-trigger";
import StudioButton from "@/components/StudioButton/StudioButton";

import styles from "./AboutSection.module.css";

const principles = [
  "Profundidad",
  "Precisión",
  "Luz",
];

export default function AboutSection() {
  return (
    <section id="estudio" className={styles.section}>
      <div className={styles.wrapper}>
        {/* IMAGEN */}

        <div className={styles.imageColumn}>
          <ScrollAnimationTrigger
            effect="scale"
            threshold={0.15}
            once
            duration={1}
            fromScale={0.94}
            toScale={1}
            className={styles.animationFull}
          >
            <div className={styles.imageFrame}>
              <Image
                src="/media/about.jpeg"
                alt="Arquitectura Darkham"
                fill
                
                sizes="(max-width: 768px) 100vw, 48vw"
                className={styles.image}
              />

              <div
                className={styles.imageOverlay}
                aria-hidden="true"
              />

              <div className={styles.imageCaption}>
                <span className={styles.captionLine} />
                <span>Arquitectura / Darkham</span>
              </div>
            </div>
          </ScrollAnimationTrigger>
        </div>

        {/* CONTENIDO */}

        <div className={styles.contentColumn}>
          <ScrollAnimationTrigger
            effect="fade"
            threshold={0.15}
            once
            duration={0.8} children={undefined}          >
          </ScrollAnimationTrigger>

          <ScrollAnimationTrigger
            effect="slide"
            direction="up"
            threshold={0.15}
            once
            duration={0.9}
            delay={0.08}
          >
            <h2 className={styles.title}>
              Arquitectura
              <br />
              con <span>propósito.</span>
            </h2>
          </ScrollAnimationTrigger>

          <ScrollAnimationTrigger
            effect="fade"
            threshold={0.15}
            once
            duration={0.9}
            delay={0.16}
          >
            <p className={styles.lead}>
              Somos un estudio de arquitectura especializado
              en el desarrollo inmobiliario y residencial,
              enfocado en la creación de viviendas y edificios
              con identidad, precisión y una mirada conceptual
              relevante.
            </p>
          </ScrollAnimationTrigger>

          <ScrollAnimationTrigger
            effect="slide"
            direction="up"
            threshold={0.15}
            once
            duration={0.85}
            delay={0.24}
          >
            <div className={styles.textBlock}>
              <p>
                Nuestro trabajo parte de entender el espacio,
                la luz, la proporción y la materia como
                elementos fundamentales del habitar.
              </p>

              <p>
                Desarrollamos arquitectura que busca expresar
                con claridad y coherencia su propósito,
                equilibrando técnica, emoción y funcionalidad.
              </p>
            </div>
          </ScrollAnimationTrigger>

          <ScrollAnimationTrigger
            effect="slide"
            direction="up"
            threshold={0.12}
            once
            duration={0.8}
            delay={0.32}
          >
            <div className={styles.principles}>
              {principles.map((principle) => (
                <div
                  key={principle}
                  className={styles.principle}
                >
                  <span className={styles.principleDot} />
                  <span>{principle}</span>
                </div>
              ))}
            </div>
          </ScrollAnimationTrigger>

          <ScrollAnimationTrigger
            effect="fade"
            threshold={0.1}
            once
            duration={0.8}
            delay={0.4}
          >
            <StudioButton
              href="/estudio"
              iconPosition="right"
              className={styles.aboutButton}
            >
              Conoce el estudio
            </StudioButton>
          </ScrollAnimationTrigger>
        </div>
      </div>

      <div
        className={styles.bottomLine}
        aria-hidden="true"
      >
        <span />
      </div>
    </section>
  );
}