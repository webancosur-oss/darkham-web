import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.title,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    lang: "es-PE",
    background_color: "#f5fbf6",
    theme_color: "#f5fbf6",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: siteConfig.logo, sizes: "any", type: "image/svg+xml" },
    ],
  };
}
