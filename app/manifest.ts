import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Raghav Vian Panthi - Full Stack Developer Portfolio",
    short_name: "Raghav Panthi",
    description:
      "Full Stack Developer from Nepal working in backend engineering with Go and Python, full-stack development, and AI/ML.",

    start_url: "/",
    display: "standalone",

    background_color: "#0f172a",
    theme_color: "#1e40af",

    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  }
}
