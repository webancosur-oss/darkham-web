import Image from "next/image";
import styles from "./StudioPeople.module.css";

const people = [
  {
    name: "Juan Matamoros",
    image: "/media/studio/juan.png",
  },
  {
    name: "Wendy Taipe",
    image: "/media/studio/wendy.png",
  },
  {
    name: "Romy Garcia",
    image: "/media/studio/romy.png",
  },
  {
    name: "Brayan Guerra",
    image: "/media/studio/brayan.png",
  },
];

export default function StudioPeople() {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <div className={styles.label}>
          <span>El equipo</span>
        </div>

        <h2>
          Las personas detrás
          <br />
          de cada espacio.
        </h2>
      </div>

      <div className={styles.grid}>
        {people.map((person) => (
          <article
            className={styles.person}
            key={person.image}
          >
            <div className={styles.imageWrap}>
              <Image
                src={person.image}
                alt={person.name}
                fill
                
                sizes="(max-width: 700px) 82vw, 38vw"
                className={styles.image}
              />
            </div>

            <div className={styles.info}>
              <span className={styles.number}>
                {String(
                  people.indexOf(person) + 1
                ).padStart(2, "0")}
              </span>

              <span className={styles.line} />

              <h3>{person.name}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}