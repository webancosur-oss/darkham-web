import styles from "./StudioAbout.module.css";

export default function StudioAbout() {
  return (
    <section className={styles.section}>
      <div className={styles.label}>
        <span>El estudio</span>
      </div>

      <div className={styles.content}>
        <h2>
          Diseñamos arquitectura desde la esencia del espacio.
        </h2>

        <div className={styles.text}>
          <p>
            Somos un estudio de arquitectura especializado en desarrollo
            inmobiliario y residencial. Creamos viviendas y edificios con
            identidad, precisión y una mirada conceptual relevante.
          </p>

          <p>
            Entendemos la luz, la proporción, la materia y el espacio como
            elementos fundamentales del habitar. Como artesanos que trabajan
            desde la sombra para revelar la luz, buscamos una arquitectura
            clara, coherente y honesta.
          </p>

          <p>
            Trabajamos junto a empresas inmobiliarias, inversionistas y
            usuarios que valoran una arquitectura de alto estándar, equilibrando
            técnica, emoción y funcionalidad.
          </p>
        </div>
      </div>
    </section>
  );
}