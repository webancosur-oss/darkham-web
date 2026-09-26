import Image from "next/image";
import styles from "./StudioHero.module.css";

export default function StudioHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.imageWrapper}>
        <Image
          src="/media/studio/detail.jpg"
          alt="Studio Darkham"
          fill
          priority
          sizes="100vw"
          
          className={styles.image}
        />

        <div className={styles.overlay} />

        <div className={styles.top}>
          <span>Studio Darkham</span>
          <span>Arquitectura contemporánea</span>
        </div>

        <div className={styles.bottom}>
          <p className={styles.kicker}>El estudio</p>

          <div className={styles.titleWrap}>
            <h1>
              Una manera de
              <br />
              hacer arquitectura.
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}