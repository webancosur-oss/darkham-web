export type ProjectCategory =
  | "Edificios"
  | "Casas"
  | "Lotizaciones"
  | "Resort";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  location: string;
  year: string;
  category: ProjectCategory;
  type: string;
  area: string;
  status: string;
  description: string;
  concept: string;
  image: string;
  images: ProjectImage[];
  featured?: boolean;
  architect: string;
  program: string;
}

export const projects: Project[] = [
  // ============================================================
  // EDIFICIOS
  // ============================================================

  {
    slug: "distrito-san-carlos",
    title: "Distrito San Carlos",
    location: "Huancayo, Junín",
    year: "2026",
    category: "Edificios",
    type: "Edificio residencial",
    area: "Proyecto urbano",
    status: "En desarrollo",
    featured: true,
    architect: "Studio Darkham",
    program: "Residencial / Comercial",
    description:
      "Un nuevo modelo de ciudad residencial concebido para integrar vivienda, servicios, tecnología y espacios de encuentro.",
    concept:
      "Distrito San Carlos plantea una visión contemporánea de comunidad urbana. El proyecto integra arquitectura, paisaje y servicios en una experiencia residencial conectada con las necesidades de una nueva generación.",
    image: "/portafolio/edificios/distrito_sc/escena4.png",
    images: [
      {
        src: "/portafolio/edificios/distrito_sc/escena4.png",
        alt: "Vista general de Distrito San Carlos",
      },
      {
        src: "/portafolio/edificios/distrito_sc/escena1.png",
        alt: "Espacio urbano de Distrito San Carlos",
      },
      {
        src: "/portafolio/edificios/distrito_sc/escena2.png",
        alt: "Perspectiva arquitectónica de Distrito San Carlos",
      },
      {
        src: "/portafolio/edificios/distrito_sc/escena3.png",
        alt: "Espacio público de Distrito San Carlos",
      },
      {
        src: "/portafolio/edificios/distrito_sc/remate_visual.png",
        alt: "Área residencial de Distrito San Carlos",
      },
      {
        src: "/portafolio/edificios/distrito_sc/escena5.png",
        alt: "Arquitectura de Distrito San Carlos",
      },
      {
        src: "/portafolio/edificios/distrito_sc/bar.png",
        alt: "Bar de Distrito San Carlos",
      },
      {
        src: "/portafolio/edificios/distrito_sc/box.png",
        alt: "Box de Distrito San Carlos",
      },
      {
        src: "/portafolio/edificios/distrito_sc/escultura.png",
        alt: "Escultura de Distrito San Carlos",
      },
      {
        src: "/portafolio/edificios/distrito_sc/recepcion.png",
        alt: "Recepción de Distrito San Carlos",
      },
    ],
  },

  {
    slug: "moro-416",
    title: "Moro 416",
    location: "Huancayo, Junín",
    year: "2026",
    category: "Edificios",
    type: "Edificio residencial",
    area: "Proyecto residencial",
    status: "En desarrollo",
    featured: true,
    architect: "Studio Darkham",
    program: "Residencial",
    description:
      "Una propuesta residencial contemporánea que combina eficiencia espacial, identidad arquitectónica y vida urbana.",
    concept:
      "Moro 416 busca construir una relación equilibrada entre privacidad y vida colectiva mediante una arquitectura limpia, funcional y cuidadosamente articulada.",
    image: "/portafolio/imagenes_variadas/vista1.png",
    images: [
      {
        src: "/portafolio/imagenes_variadas/vista1.png",
        alt: "Vista de Moro 416",
      },
      {
        src: "/portafolio/imagenes_variadas/vista10.png",
        alt: "Perspectiva de Moro 416",
      },
      {
        src: "/portafolio/imagenes_variadas/vista3.png",
        alt: "Vista arquitectónica de Moro 416",
      },
      {
        src: "/portafolio/imagenes_variadas/vista4.png",
        alt: "Vista exterior de Moro 416",
      },
    ],
  },

  {
    slug: "neo-rivera",
    title: "Neo Rivera",
    location: "Huancayo, Junín",
    year: "2026",
    category: "Edificios",
    type: "Edificio residencial",
    area: "Proyecto residencial",
    status: "En desarrollo",
    featured: true,
    architect: "Studio Darkham",
    program: "Residencial / Wellness",
    description:
      "Un proyecto residencial inspirado en el bienestar, la luz natural y una relación más consciente con el espacio.",
    concept:
      "Neo Rivera incorpora una visión wellness a la arquitectura residencial mediante espacios de encuentro, descanso y recuperación que prolongan la experiencia del hogar.",
    image: "/portafolio/edificios/neo_rivera/vista_frontal.png",
    images: [
      { src: "/portafolio/edificios/neo_rivera/vista_frontal.png", alt: "Vista frontal de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/vista_entrada.png", alt: "Ingreso de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/lobby_wellness.png", alt: "Lobby wellness de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/terrace_wellness1.png", alt: "Terraza wellness de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/terrace_wellness2.png", alt: "Segunda terraza wellness de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/terrace_wellness3.png", alt: "Espacio wellness de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/cocina1.png", alt: "Cocina de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/cocina2.png", alt: "Segunda vista de cocina de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/habitacion1.png", alt: "Habitación de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/habitacion2.png", alt: "Segunda habitación de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/sala1.png", alt: "Sala de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/sala2.png", alt: "Segunda vista de sala de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/spa_eco_wash.png", alt: "Spa Eco Wash de Neo Rivera" },
      { src: "/portafolio/edificios/neo_rivera/servicio_higienico.png", alt: "Servicio higiénico de Neo Rivera" },
    ],
  },

  {
    slug: "neo-eterna",
    title: "Neo Eterna",
    location: "Huancayo, Junín",
    year: "2025",
    category: "Edificios",
    type: "Edificio residencial",
    area: "Proyecto residencial",
    status: "En desarrollo",
    featured: true,
    architect: "Studio Darkham",
    program: "Residencial",
    description:
      "Una propuesta residencial contemporánea donde la arquitectura se construye a partir de experiencias y espacios de encuentro.",
    concept:
      "Neo Eterna explora una arquitectura urbana sobria acompañada por espacios comunes diseñados para extender la vida del departamento hacia el edificio.",
    image: "/portafolio/edificios/neo_eterna/vista1.png",
    images: [
      { src: "/portafolio/edificios/neo_eterna/vista1.png", alt: "Vista de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/vista2.png", alt: "Perspectiva de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/vista3.png", alt: "Arquitectura de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/vista4.png", alt: "Vista exterior de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/vista5.png", alt: "Espacio de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/vista6.png", alt: "Interior de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/vista7.png", alt: "Área común de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/vista8.png", alt: "Vista nocturna de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/lobby.png", alt: "Lobby de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/sky_garden.png", alt: "Sky Garden de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/bar.png", alt: "Bar de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/billar.png", alt: "Sala de billar de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/billar2.png", alt: "Área de billar de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/sala_reuniones.png", alt: "Sala de reuniones de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/zona_parrilla.png", alt: "Zona de parrilla de Neo Eterna" },
      { src: "/portafolio/edificios/neo_eterna/detalle.png", alt: "Detalle arquitectónico de Neo Eterna" },
    ],
  },

  {
    slug: "neo-balto",
    title: "Neo Balto",
    location: "Huancayo, Junín",
    year: "2025",
    category: "Edificios",
    type: "Edificio residencial",
    area: "Proyecto residencial",
    status: "En desarrollo",
    architect: "Studio Darkham",
    program: "Residencial",
    description:
      "Una propuesta contemporánea que busca equilibrar identidad urbana, funcionalidad y calidad espacial.",
    concept:
      "Neo Balto plantea una arquitectura residencial de líneas precisas, con una composición orientada a generar espacios habitables y áreas comunes de encuentro.",
    image: "/media/projects/neo-balto.jpeg",
    images: [
      {
        src: "/media/projects/neo-balto.jpeg",
        alt: "Vista principal de Neo Balto",
      },
    ],
  },

  {
    slug: "neo-emperatriz",
    title: "Neo Emperatriz",
    location: "Huancayo, Junín",
    year: "2025",
    category: "Edificios",
    type: "Edificio residencial",
    area: "Proyecto residencial",
    status: "En desarrollo",
    featured: true,
    architect: "Studio Darkham",
    program: "Residencial",
    description:
      "Una arquitectura residencial de carácter contemporáneo definida por espacios interiores cálidos y una fuerte presencia volumétrica.",
    concept:
      "Neo Emperatriz combina una expresión exterior sobria con interiores pensados para generar continuidad, confort y diferentes experiencias de uso.",
    image: "/portafolio/edificios/neo_emperatriz/vista1.png",
    images: [
      { src: "/portafolio/edificios/neo_emperatriz/vista1.png", alt: "Vista de Neo Emperatriz" },
      { src: "/portafolio/edificios/neo_emperatriz/vista2.png", alt: "Perspectiva de Neo Emperatriz" },
      { src: "/portafolio/edificios/neo_emperatriz/vista3.png", alt: "Vista arquitectónica de Neo Emperatriz" },
      { src: "/portafolio/edificios/neo_emperatriz/vista4.png", alt: "Vista exterior de Neo Emperatriz" },
      { src: "/portafolio/edificios/neo_emperatriz/sala.png", alt: "Sala de Neo Emperatriz" },
      { src: "/portafolio/edificios/neo_emperatriz/habitacion_principal.png", alt: "Habitación principal de Neo Emperatriz" },
      { src: "/portafolio/edificios/neo_emperatriz/bar.png", alt: "Bar de Neo Emperatriz" },
      { src: "/portafolio/edificios/neo_emperatriz/zona_parrilas.png", alt: "Zona de parrillas de Neo Emperatriz" },
    ],
  },

  {
    slug: "neo-origen",
    title: "Neo Origen",
    location: "El Tambo, Huancayo",
    year: "2025",
    category: "Edificios",
    type: "Edificio residencial",
    area: "Proyecto residencial",
    status: "Construido",
    architect: "Studio Darkham",
    program: "Residencial",
    description:
      "Una propuesta residencial que recupera la importancia de la luz, la proporción y los espacios de encuentro.",
    concept:
      "Neo Origen trabaja una arquitectura contemporánea de escala doméstica, incorporando elementos de identidad y espacios comunes que enriquecen la experiencia cotidiana.",
    image: "/portafolio/edificios/neo_origen/vista_frontal_cielo_gris.png",
    images: [
      // { src: "/portafolio/edificios/neo_origen/vista_frontal_cielo_gris.png", alt: "Vista frontal de Neo Origen" },
      { src: "/portafolio/edificios/neo_origen/ingreso.png", alt: "Ingreso de Neo Origen" },
      { src: "/portafolio/edificios/neo_origen/circulo_celosia_metalico.png", alt: "Celosía metálica de Neo Origen" },
      { src: "/portafolio/edificios/neo_origen/circulo_cenital.png", alt: "Detalle cenital de Neo Origen" },
      { src: "/portafolio/edificios/neo_origen/telescopio.png", alt: "Espacio común de Neo Origen" },
      { src: "/portafolio/edificios/neo_origen/zona_billar.png", alt: "Zona de billar de Neo Origen" },
    ],
  },

  {
    slug: "neo-xport",
    title: "Neo Xport",
    location: "Huancayo, Junín",
    year: "2025",
    category: "Edificios",
    type: "Edificio residencial",
    area: "Proyecto residencial",
    status: "En desarrollo",
    architect: "Studio Darkham",
    program: "Residencial",
    description:
      "Una propuesta residencial contemporánea enfocada en la flexibilidad, recuperación y nuevas formas de habitar.",
    concept:
      "Neo Xport incorpora espacios complementarios que responden a una visión más dinámica del hogar contemporáneo, combinando áreas privadas, sociales y de recuperación.",
    image: "/portafolio/edificios/neo_xport/vista_noche.png",
    images: [
      { src: "/portafolio/edificios/neo_xport/vista_noche.png", alt: "Vista nocturna de Neo Xport" },
      { src: "/portafolio/edificios/neo_xport/XPORT (1).png", alt: "Vista principal de Neo Xport" },
      { src: "/portafolio/edificios/neo_xport/XPORT 3.png", alt: "Perspectiva de Neo Xport" },
      { src: "/portafolio/edificios/neo_xport/vista_isometrica_impulso.png", alt: "Vista isométrica de Neo Xport" },
      { src: "/portafolio/edificios/neo_xport/vista_isometrico_luz.png", alt: "Vista isométrica con iluminación de Neo Xport" },
      { src: "/portafolio/edificios/neo_xport/sala.png", alt: "Sala de Neo Xport" },
      { src: "/portafolio/edificios/neo_xport/cocina.png", alt: "Cocina de Neo Xport" },
      { src: "/portafolio/edificios/neo_xport/terrace.png", alt: "Terraza de Neo Xport" },
      { src: "/portafolio/edificios/neo_xport/sala_recuperacion.png", alt: "Sala de recuperación de Neo Xport" },
      { src: "/portafolio/edificios/neo_xport/SALA DE RECUPERACIÓN 1.png", alt: "Segunda vista de sala de recuperación de Neo Xport" },
      { src: "/portafolio/edificios/neo_xport/sala_reuniones.png", alt: "Sala de reuniones de Neo Xport" },
    ],
  },

  // ============================================================
  // CASAS
  // Todas las imágenes ubicadas en /portafolio/casas/ pertenecen
  // a esta categoría. NO forman parte de Camino Real.
  // ============================================================

  {
    slug: "casas",
    title: "Casas",
    location: "Junín, Perú",
    year: "2025",
    category: "Casas",
    type: "Casas residenciales",
    area: "Colección de propuestas",
    status: "Portafolio",
    featured: true,
    architect: "Studio Darkham",
    program: "Residencial",
    description:
      "Colección de propuestas residenciales que exploran diferentes formas de habitar, distribución y expresión arquitectónica.",
    concept:
      "La categoría Casas reúne las propuestas residenciales y referencias de vivienda del portafolio, manteniendo sus imágenes independientes de los proyectos de lotización.",
    image: "/portafolio/casas/casa-proyecto-matlu.png",
    images: [
      {
        src: "/portafolio/casas/casa-proyecto-matlu.png",
        alt: "Casa proyecto Matlu",
      },
      {
        src: "/portafolio/casas/casa1.png",
        alt: "Casa 1",
      },
      {
        src: "/portafolio/casas/casa11.png",
        alt: "Casa 11",
      },
      {
        src: "/portafolio/casas/casa2.png",
        alt: "Casa 2",
      },
      {
        src: "/portafolio/casas/casa3.png",
        alt: "Casa 3",
      },
      {
        src: "/portafolio/casas/casa4.png",
        alt: "Casa 4",
      },
      {
        src: "/portafolio/casas/casa5.png",
        alt: "Casa 5",
      },
      {
        src: "/portafolio/casas/casa6.png",
        alt: "Casa 6",
      },
      {
        src: "/portafolio/casas/casa7.jpeg",
        alt: "Casa 7",
      },
      {
        src: "/portafolio/casas/casa8.png",
        alt: "Casa 8",
      },
      {
        src: "/portafolio/casas/camino_real.png",
        alt: "Casa de Camino Real",
      },
      {
        src: "/portafolio/casas/cocina.png",
        alt: "Cocina de propuesta residencial",
      },
      {
        src: "/portafolio/casas/sala.png",
        alt: "Sala de propuesta residencial",
      },
      {
        src: "/portafolio/casas/vista_frontal.png",
        alt: "Vista frontal de propuesta residencial",
      },
    ],
  },

  // ============================================================
  // LOTIZACIONES
  // ============================================================

  {
    slug: "camino-real",
    title: "Camino Real",
    location: "Huancayo, Junín",
    year: "2025",
    category: "Lotizaciones",
    type: "Desarrollo residencial",
    area: "Proyecto urbano",
    status: "En desarrollo",
    architect: "Studio Darkham",
    program: "Residencial",
    description:
      "Una propuesta de vivienda y urbanismo que busca construir una relación equilibrada entre comunidad, paisaje y vida cotidiana.",
    concept:
      "Camino Real articula espacios residenciales y áreas de encuentro mediante una planificación orientada a generar una experiencia urbana ordenada y habitable.",
    image: "/portafolio/lotizaciones/camino-real/ciclovia.png",
    images: [
      {
        src: "/portafolio/lotizaciones/camino-real/ciclovia.png",
        alt: "Ciclovía de Camino Real",
      },
      {
        src: "/portafolio/lotizaciones/camino-real/gimanasio.png",
        alt: "Gimnasio de Camino Real",
      },
    ],
  },

  {
    slug: "colinas-de-moro",
    title: "Colinas de Moro",
    location: "Concepción, Junín",
    year: "2025",
    category: "Lotizaciones",
    type: "Desarrollo urbano",
    area: "Proyecto urbano",
    status: "En desarrollo",
    architect: "Studio Darkham",
    program: "Residencial",
    description:
      "Una propuesta de urbanización integrada al paisaje de Concepción y su entorno natural.",
    concept:
      "Colinas de Moro trabaja la relación entre trazado urbano, paisaje y espacio público para construir una experiencia residencial vinculada al territorio.",
    image: "/portafolio/lotizaciones/colinas-moro/calle1.png",
    images: [
      { src: "/portafolio/lotizaciones/colinas-moro/calle1.png", alt: "Calle de Colinas de Moro" },
      { src: "/portafolio/lotizaciones/colinas-moro/calle2.png", alt: "Segunda calle de Colinas de Moro" },
      { src: "/portafolio/lotizaciones/colinas-moro/parque.png", alt: "Parque de Colinas de Moro" },
      { src: "/portafolio/lotizaciones/colinas-moro/carretera_central.png", alt: "Carretera Central junto a Colinas de Moro" },
      { src: "/portafolio/lotizaciones/colinas-moro/plot_plano.png", alt: "Plano de Colinas de Moro" },
    ],
  },

  {
    slug: "terrazas-de-concepcion",
    title: "Terrazas de Concepción",
    location: "Concepción, Junín",
    year: "2025",
    category: "Lotizaciones",
    type: "Desarrollo urbano",
    area: "Proyecto urbano",
    status: "En desarrollo",
    architect: "Studio Darkham",
    program: "Residencial",
    description:
      "Un desarrollo residencial planteado a partir de la topografía, las visuales y la conexión con el territorio.",
    concept:
      "Terrazas de Concepción aprovecha las condiciones naturales del lugar para generar una propuesta urbana con diferentes perspectivas y relaciones con el paisaje.",
    image: "/portafolio/lotizaciones/terrazas-concepcion/perspectiva_av_leopoldo_penia.png",
    images: [
      {
        src: "/portafolio/lotizaciones/terrazas-concepcion/perspectiva_av_leopoldo_penia.png",
        alt: "Avenida Leopoldo Peña de Terrazas de Concepción",
      },
      {
        src: "/portafolio/lotizaciones/terrazas-concepcion/perspectiva_carretera_general.png",
        alt: "Perspectiva general de Terrazas de Concepción",
      },
    ],
  },

  // ============================================================
  // RESORT
  // ============================================================

  {
    slug: "zagari",
    title: "Zagari Resort Club",
    location: "Selva peruana",
    year: "2025",
    category: "Resort",
    type: "Resort",
    area: "Proyecto turístico",
    status: "En desarrollo",
    featured: true,
    architect: "Studio Darkham",
    program: "Hospitalidad / Recreación",
    description:
      "Un concepto de hospitalidad inmerso en la naturaleza que transforma el paisaje en parte esencial de la experiencia.",
    concept:
      "Zagari Resort Club plantea una arquitectura de descanso y conexión con la naturaleza mediante cabañas, espacios comunes y experiencias exteriores integradas al territorio.",
    image: "/portafolio/resort/zagari/cabania_domo.png",
    images: [
      { src: "/portafolio/resort/zagari/cabania_domo.png", alt: "Cabaña domo de Zagari Resort Club" },
      { src: "/portafolio/resort/zagari/portico.png", alt: "Pórtico de Zagari Resort Club" },
      { src: "/portafolio/resort/zagari/portico_parte_baja.png", alt: "Pórtico inferior de Zagari Resort Club" },
      { src: "/portafolio/resort/zagari/statua.png", alt: "Escultura de Zagari Resort Club" },
      { src: "/portafolio/resort/zagari/vista_planta.png", alt: "Vista de planta de Zagari Resort Club" },
    ],
  },
];

export const projectCategories = [
  "Edificios",
  "Casas",
  "Lotizaciones",
  "Resort",
] as const;
