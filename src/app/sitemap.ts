import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/software", priority: 0.9 },
    { path: "/technologies", priority: 0.7 },
    { path: "/process", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
  ];
  return pages.map((p) => ({
    url: `${siteUrl}${p.path}`,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
