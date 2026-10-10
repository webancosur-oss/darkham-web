import {
  projectCategories,
  projects,
} from "@/app/proyectos/components/ProjectData";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org): resumen legible para motores de IA (GEO).
export function GET() {
  const projectLines = projectCategories
    .map((category) => {
      const items = projects
        .filter((project) => project.category === category)
        .map(
          (project) =>
            `- [${project.title}](${absoluteUrl(`/proyectos/${project.slug}`)}): ${project.type} en ${project.location} (${project.year}, ${project.status.toLowerCase()}). ${project.description}`
        );

      return items.length ? `### ${category}\n\n${items.join("\n")}` : "";
    })
    .filter(Boolean)
    .join("\n\n");

  const body = `# ${siteConfig.name}

> ${siteConfig.description}

Darkham (Studio Darkham) es un estudio de arquitectura con sede en ${siteConfig.address.streetAddress}, ${siteConfig.address.addressLocality}, ${siteConfig.address.addressRegion}, Perú. Trabaja con inversionistas, desarrolladores inmobiliarios y familias en Huancayo, El Tambo, Concepción y el resto de Junín.

## Contacto

- Correo: ${siteConfig.email}
- Teléfono / WhatsApp: ${siteConfig.phone}
- Dirección: ${siteConfig.address.streetAddress}, ${siteConfig.address.addressLocality}, Perú
- Instagram: ${siteConfig.sameAs[0]}
- Facebook: ${siteConfig.sameAs[1]}
- TikTok: ${siteConfig.sameAs[2]}

## Páginas principales

- [Inicio](${absoluteUrl("/")}): presentación del estudio, propósito, misión, visión y valores.
- [Estudio](${absoluteUrl("/estudio")}): equipo y enfoque de diseño.
- [Servicios](${absoluteUrl("/servicios")}): estudios preliminares, proyectos inmobiliarios, viviendas, visualización 3D y anteproyectos; planes Umbra (respuesta inmediata), Shadow (impulso comercial) y Dark (solución integral).
- [Proyectos](${absoluteUrl("/proyectos")}): portafolio completo.
- [Contacto](${absoluteUrl("/contacto")}): formulario y WhatsApp.

## Proyectos

${projectLines}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
