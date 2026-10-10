import type { Metadata } from "next";
import { notFound } from "next/navigation";

import JsonLd from "@/components/JsonLd/JsonLd";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  organizationId,
  pageMetadata,
} from "@/lib/site";

import {
  projects,
} from "../components/ProjectData";

import ProjectHero from "../components/ProjectHero";
import ProjectIntro from "../components/ProjectIntro";
import ProjectGallery from "../components/ProjectGallery";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return {};
  }

  return pageMetadata({
    title: `${project.title} — ${project.type} en ${project.location}`,
    description: project.description,
    path: `/proyectos/${project.slug}`,
    image: project.image,
    imageAlt: project.images[0]?.alt ?? project.title,
  });
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(`/proyectos/${project.slug}`)}#project`,
    name: project.title,
    headline: `${project.title} — ${project.type}`,
    description: project.description,
    abstract: project.concept,
    url: absoluteUrl(`/proyectos/${project.slug}`),
    genre: project.category,
    keywords: [project.type, project.program, project.category],
    dateCreated: project.year,
    creativeWorkStatus: project.status,
    inLanguage: "es-PE",
    locationCreated: {
      "@type": "Place",
      name: project.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: project.location,
        addressCountry: "PE",
      },
    },
    creator: { "@id": organizationId },
    image: project.images.map((image) => ({
      "@type": "ImageObject",
      contentUrl: absoluteUrl(image.src),
      caption: image.alt,
    })),
  };

  return (
    <main>
      <JsonLd data={projectJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Proyectos", path: "/proyectos" },
          {
            name: project.title,
            path: `/proyectos/${project.slug}`,
          },
        ])}
      />

      <ProjectHero project={project} />

      <ProjectIntro project={project} />

      <ProjectGallery images={project.images} />
    </main>
  );
}