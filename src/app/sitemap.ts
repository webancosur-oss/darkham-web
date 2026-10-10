import type { MetadataRoute } from "next";

import { projects } from "@/app/proyectos/components/ProjectData";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/proyectos", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/servicios", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/estudio", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contacto", priority: 0.7, changeFrequency: "yearly" as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: absoluteUrl(`/proyectos/${project.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
    images: project.images.map((image) => absoluteUrl(image.src)),
  }));

  return [...staticRoutes, ...projectRoutes];
}
