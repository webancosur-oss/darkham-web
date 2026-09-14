import { notFound } from "next/navigation";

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

  return (
    <main>
      <ProjectHero project={project} />

      <ProjectIntro project={project} />

      <ProjectGallery images={project.images} />
    </main>
  );
}