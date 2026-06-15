import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Statik dışa aktarma (output: "export") için gerekli.
export const dynamic = "force-static";

const staticRoutes = [
  "",
  "/servers",
  "/matches",
  "/tournaments",
  "/leaderboard",
  "/news",
  "/store",
  "/about",
  "/contact",
  "/legal/privacy",
  "/legal/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
