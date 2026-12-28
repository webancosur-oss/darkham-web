import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
   allowedDevOrigins: [
    "192.168.1.75",
    "192.168.1.131",
  ],

  images: {
    // El portafolio tiene originales de hasta 101 MB; con el límite por defecto (50 MB) la petición se cuelga
    maximumResponseBody: 110_000_000,

    formats: [
      "image/avif",
      "image/webp",
    ],

    qualities: [
      100,
      75,
      50,
      25,
      10,
      5,
      80,
    ],
  },
};

export default nextConfig;
