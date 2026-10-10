import Image from "next/image";
import type { Metadata } from "next";

import JsonLd from "@/components/JsonLd/JsonLd";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  organizationId,
  pageMetadata,
} from "@/lib/site";

import styles from "./ServicesPage.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Servicios de arquitectura",
  description:
    "Estudios preliminares, proyectos inmobiliarios, diseño de viviendas, visualización 3D y anteproyectos en Huancayo. Planes Umbra, Shadow y Dark para inversionistas y desarrolladores.",
  path: "/servicios",
  image: "/portafolio/edificios/neo_eterna/vista1.png",
});

const services = [
  {
    number: "01",
    title: "Estudios preliminares",
    description:
      "Estudios preliminares para la factibilidad de proyectos.",
  },
  {
    number: "02",
    title: "Proyectos inmobiliarios",
    description:
      "Diseño de proyectos inmobiliarios desde una mirada arquitectónica y estratégica.",
  },
  {
    number: "03",
    title: "Viviendas",
    description:
      "Diseño de viviendas unifamiliares y multifamiliares.",
  },
  {
    number: "04",
    title: "Visualización 3D",
    description:
      "Visualización 3D comercial para comunicar el proyecto con claridad.",
  },
  {
    number: "05",
    title: "Anteproyectos",
    description:
      "Diseño y desarrollo de anteproyectos arquitectónicos.",
  },
];

const plans = [
  {
    name: "PLAN UMBRA",
    type: "Respuesta inmediata",
    className: styles.umbra,
    intro:
      "La respuesta inmediata que tu inversión requiere. Diseñado para la toma de decisiones bajo presión. Este paquete prioriza la velocidad en el análisis normativo y la cabida para asegurar que ninguna oportunidad de negocio se escape.",
    items: [
      "Arquitectura: Estudio de cabida de alta velocidad y optimización de área vendible.",
      "Activos: Modelado 3D conceptual y 02 Renders Express de fachada para validación inmediata.",
    ],
    purpose:
      "Obtener viabilidad técnica en tiempo récord para asegurar el terreno o la inversión.",
  },
  {
    name: "PLAN SHADOW",
    type: "Impulso comercial",
    className: styles.shadow,
    intro:
      "El motor visual para el éxito en preventa. Este paquete transforma el proyecto en un producto comercial irresistible. Nos enfocamos en la estética que vende y en los insumos digitales que su equipo de marketing necesita hoy.",
    items: [
      "Arquitectura: Diseño de áreas comunes de tendencia y optimización de departamentos tipo.",
      "Renders Premium: Perspectivas fotorrealistas de alta fidelidad.",
      "Planos Comerciales: Planimetría ambientada y estética para catálogos.",
      "Vistas 360°: Inmersión digital para showrooms y portales inmobiliarios.",
    ],
    purpose:
      "Generar flujo de caja acelerado mediante una imagen de proyecto ganadora.",
  },
  {
    name: "PLAN DARK",
    type: "Solución integral",
    className: styles.dark,
    intro:
      "La solución técnica definitiva coordinada con marketing digital. Es nuestra propuesta más robusta. Unimos la ingeniería completa del proyecto arquitectónico con la potencia de una estrategia publicitaria masiva.",
    items: [
      "Arquitectura e Ingeniería: Proyecto arquitectónico integral, licencia de proyecto y planos para obra.",
      "Galería Holística: Set completo de renders de todos los ambientes del edificio.",
      "Tour Virtual Navegable: Recorrido interactivo de alta experiencia de usuario.",
      "Sinergia Estratégica: Gestión directa con nuestra Agencia de Marketing para el lanzamiento y pauta publicitaria (Ads).",
    ],
    purpose:
      "Garantizar una ejecución técnica sin errores y una comercialización líder en el sector.",
  },
];

const process = [
  {
    number: "01",
    title: "Estudios preliminares",
    description:
      "Intercambio de información y relatos imaginarios del proyecto. Interpretamos y especializamos la idea inicial.",
    deliverables: [
      "Datos de terreno.",
      "Elaboración, objetivos y encargo.",
      "Programa arquitectónico.",
      "Esquema, apuntes y concepto.",
      "Ubicación, contexto, visuales y orientación.",
    ],
  },
  {
    number: "02",
    title: "Anteproyecto",
    description:
      "Primera etapa técnica, desarrollada en función al diseño, listado de ambientes, circulación, paquetes funcionales y parámetros técnico-municipales.",
    deliverables: [
      "Esquemas y propuesta de distribución.",
      "Volumetría y maqueta virtual inicial.",
      "Desarrollo de plantas de distribución.",
      "Predimensionamiento.",
      "Imágenes proyectuales.",
    ],
  },
  {
    number: "03",
    title: "Especialidades",
    description:
      "Intercambio de información con especialistas e ingenieros. El arquitecto dirige la compatibilización para defender el concepto del proyecto dentro de las normas de ingeniería.",
    deliverables: [
      "Desarrollo técnico.",
      "Información del proyecto para ingenierías.",
      "Reunión con ingenieros.",
      "Informe técnico, desarrollo y compatibilización.",
      "Cascos interiores.",
      "Pre-costo.",
      "Inicio del desarrollo básico de interiores.",
    ],
  },
  {
    number: "04",
    title: "Proyecto",
    description:
      "Preparación de la información para la obra y expediente municipal.",
    deliverables: [
      "Planos de las cuatro especialidades.",
      "Memoria descriptiva.",
      "Planos de ubicación y localización.",
      "FUE.",
      "Planos de obra.",
      "Materiales, acabados y detalles constructivos.",
      "Recopilación de datos para expediente.",
      "Reunión con clientes.",
      "Imágenes finales y maqueta virtual del proyecto.",
    ],
  },
];

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Servicios de arquitectura Darkham",
  url: absoluteUrl("/servicios"),
  itemListElement: [
    ...services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        serviceType: "Arquitectura",
        provider: { "@id": organizationId },
        areaServed: "Huancayo, Junín, Perú",
      },
    })),
    ...plans.map((plan) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: plan.name,
        description: `${plan.type}. ${plan.purpose}`,
        provider: { "@id": organizationId },
      },
    })),
  ],
};

export default function ServiciosPage() {
  return (
    <main className={styles.page}>
      <JsonLd data={servicesJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Servicios", path: "/servicios" },
        ])}
      />
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/portafolio/edificios/neo_eterna/vista1.png"
            alt="Arquitectura Studio Darkham"
            fill
            priority
            sizes="100vw"
            
          />
        </div>

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Servicios</span>

          <h1>
            Espacios
            <br />
            con propósito.
          </h1>

          <p>
            Arquitectura con intención, precisión y una mirada
            conceptual relevante.
          </p>
        </div>

        <div className={styles.heroBottom}>
          <span>Studio Darkham</span>
          <span>Arquitectura con propósito</span>
        </div>
      </section>

      {/* SERVICES */}
      <section className={styles.services}>
        <div className={styles.sectionLabel}>
          <span>Qué hacemos</span>
        </div>

        <div className={styles.servicesMain}>
          <div className={styles.servicesIntro}>
            <h2>
              Diseñamos desde
              <br />
              la esencia.
            </h2>

            <p>
              Desarrollamos soluciones arquitectónicas para proyectos
              inmobiliarios y residenciales, desde la exploración inicial
              hasta la definición técnica.
            </p>
          </div>

          <div className={styles.serviceList}>
            {services.map((service) => (
              <article
                className={styles.serviceItem}
                key={service.number}
              >
                <span className={styles.serviceNumber}>
                  {service.number}
                </span>

                <div className={styles.serviceInfo}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section className={styles.plans} id="planes">
        <div className={styles.plansHeader}>
          <div className={styles.sectionLabel}>
            <span>Elige tu plan</span>
          </div>

          <div>
            <h2>
              Una solución
              <br />
              para cada etapa.
            </h2>

            <p>
              Tres niveles de servicio para acompañar diferentes
              necesidades del desarrollo inmobiliario.
            </p>
          </div>
        </div>

        <div className={styles.planGrid}>
          {plans.map((plan) => (
            <article
              className={`${styles.plan} ${plan.className}`}
              key={plan.name}
            >
              <div className={styles.planTop}>
                <span>{plan.type}</span>
                <h3>{plan.name}</h3>
              </div>

              <div className={styles.planBody}>
                <p className={styles.planIntro}>{plan.intro}</p>

                <ul>
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className={styles.planPurpose}>
                  <span>Propósito</span>
                  <p>{plan.purpose}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className={styles.process}>
        <div className={styles.processHeader}>
          <div className={styles.sectionLabel}>
            <span>Proceso proyectual</span>
          </div>

          <div className={styles.processTitle}>
            <h2>
              De la idea
              <br />
              al proyecto.
            </h2>

            <p>
              Un proceso ordenado para transformar una idea en
              arquitectura desarrollada y preparada para la obra.
            </p>
          </div>
        </div>

        <div className={styles.processList}>
          {process.map((phase) => (
            <article
              className={styles.phase}
              key={phase.number}
            >
              <div className={styles.phaseNumber}>
                {phase.number}
              </div>

              <div className={styles.phaseContent}>
                <h3>{phase.title}</h3>

                <p className={styles.phaseDescription}>
                  {phase.description}
                </p>

                <div className={styles.deliverables}>
                  <span>Desarrollo</span>

                  <ul>
                    {phase.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PLANNING */}
      <section className={styles.control}>
        <div className={styles.controlImage}>
          <Image
            src="/portafolio/edificios/neo_rivera/vista_frontal.png"
            alt="Proyecto arquitectónico Darkham"
            fill
            
            sizes="(max-width: 900px) 100vw, 58vw"
          />
        </div>

        <div className={styles.controlContent}>
          <span className={styles.eyebrowDark}>
            Planificación
            <br />
            ejecución y control
          </span>

          <h2>
            Arquitectura
            <br />
            que llega
            <br />
            hasta la obra.
          </h2>

          <p>
            Nuestro trabajo no termina en la idea. El desarrollo
            técnico, la compatibilización y la preparación de la
            información permiten trasladar el concepto arquitectónico
            hacia su ejecución.
          </p>

          <span className={styles.controlLine} />
        </div>
      </section>

      {/* CTA */}
      <section className={styles.contact}>
        <div className={styles.contactInner}>
          <span>Hablemos</span>

          <h2>
            ¿Tienes un proyecto
            <br />
            en mente?
          </h2>

          <a href="mailto:darkham.arquitectura@gmail.com">
            darkham.arquitectura@gmail.com
          </a>
        </div>
      </section>
    </main>
  );
}