"use client";

import { ExternalLink } from "lucide-react";
import { ScrollAnimationTrigger } from "@/components/ui/scroll-animation-trigger";
import styles from "./LocationSection.module.css";

const googleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=ANCOSUR+Inmobiliaria,+Av.+San+Carlos+1481,+Huancayo";

export default function LocationSection() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <ScrollAnimationTrigger
          effect="fade"
          threshold={0.15}
          duration={0.8}
          once
        >
          <span className={styles.eyebrow}>UBICACIÓN</span>

          <h2 className={styles.title}>
            Cerca de todo.
            <br />
            <em>Conectados al entorno.</em>
          </h2>
        </ScrollAnimationTrigger>
      </div>

      <div className={styles.mapWrapper}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d478.7832478197682!2d-75.20215256725655!3d-12.050903396275114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x910e97117ed21c81%3A0x7a0c068a1ec166a6!2sAncosur%20Inmobiliaria!5e0!3m2!1ses-419!2spe!4v1789420493900!5m2!1ses-419!2spe"
          className={styles.map}
          title="Ubicación de ANCOSUR Inmobiliaria"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      <div className={styles.info}>
        <div className={styles.infoContent}>
          <span className={styles.infoEyebrow}>
            ANCOSUR INMOBILIARIA
          </span>

          <h3>
            Av. San Carlos 1481,
            <br />
            cuadra 14 · Huancayo
          </h3>

          <p>
            Visítanos en nuestra oficina y conversemos sobre
            tu próximo proyecto.
          </p>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mapButton}
          >
            <span>Ver ubicación en Google Maps</span>
            <ExternalLink
              size={15}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}