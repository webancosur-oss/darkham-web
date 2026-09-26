import Image from "next/image";
import styles from "./StudioApproach.module.css";

export default function StudioApproach() {
  return (
    <section className={styles.section}>
      <div className={styles.top}>
        <div className={styles.label}>
          <span>Nuestra mirada</span>
        </div>

        <h2>
          Espacio.
          <br />
          Materia.
          <br />
          Luz.
        </h2>
      </div>

      <div className={styles.bottom}>
        <div className={styles.copy}>
          <p>
            Entendemos la arquitectura como una suma de decisiones: cómo entra
            la luz, cómo se recorre un espacio, cómo envejece un material y qué
            sensación permanece después de habitarlo.
          </p>
        </div>

        <div className={styles.imageWrap}>
          <Image
            src="/media/studio/approuch.jpg"
            alt="Detalle arquitectónico de Studio Darkham"
            fill
            
            sizes="(max-width: 800px) 100vw, 78vw"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}