import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollAnimationTrigger } from "@/components/ui/scroll-animation-trigger";

import styles from "./PlansSection.module.css";

export default function PlansSection() {
  return (
    <section
      id="planes"
      className={styles.section}
    >
      <div className={styles.backgroundImage} />

      <div className={styles.overlay} />

      <div className={styles.wrapper}>
        <div className={styles.content}>
          <ScrollAnimationTrigger
            effect="slide"
            direction="up"
            threshold={0.15}
            once
            duration={0.9}
          >
            <div className={styles.main}>
              <h2>
                La arquitectura
                <br />
                <span>a la medida de tu proyecto.</span>
              </h2>
            </div>
          </ScrollAnimationTrigger>

          <ScrollAnimationTrigger
            effect="fade"
            threshold={0.15}
            once
            duration={0.9}
            delay={0.18}
          >
            <div className={styles.description}>
              <p>
                Diferentes niveles de desarrollo para acompañar
                cada proyecto desde su etapa inicial hasta su
                definición técnica y comercial.
              </p>

              <Link
                href="/servicios#planes"
                className={styles.button}
              >
                <span>Conocer nuestros planes</span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </ScrollAnimationTrigger>
        </div>
      </div>
    </section>
  );
}