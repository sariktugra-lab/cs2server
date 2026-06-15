import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Statik dışa aktarma (output: "export") için gerekli.
export const dynamic = "force-static";

/** Generates /manifest.webmanifest for PWA installability. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0a0d14",
    theme_color: "#0a0d14",
    categories: ["games", "sports", "social"],
    lang: "tr",
    dir: "ltr",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
