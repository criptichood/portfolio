import type { MetadataRoute } from "next";
import { OPEN_SOURCE_PROJECTS } from "@/lib/open-source";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: siteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: siteUrl("/portfolio"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: siteUrl("/work/ibuild3"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...OPEN_SOURCE_PROJECTS.map((project) => ({
      url: siteUrl(`/projects/${project.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
