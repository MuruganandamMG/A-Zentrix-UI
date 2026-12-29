import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/homepage";

const ROUTES = [
  "",
  "/about",
  "/services",
  "/portfolio",
  "/technology",
  "/insights",
  "/careers",
  "/jobs",
  "/contact",
  "/privacy-policy",
  "/terms",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((route) => ({
    url: `${SITE_INFO.domain}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/privacy-policy" || route === "/terms" ? 0.3 : 0.8,
  }));
}
