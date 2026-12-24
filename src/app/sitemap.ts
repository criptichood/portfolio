import type { MetadataRoute } from "next";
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
      url: siteUrl("/work/ai-construction-takeoff"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
