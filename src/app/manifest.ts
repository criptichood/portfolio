import type { MetadataRoute } from "next";
import { BRAND_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BRAND_NAME,
    short_name: BRAND_NAME,
    description: "Practical AI and web tools for everyday work.",
    start_url: "/",
    display: "standalone",
    background_color: "#131516",
    theme_color: "#3f51b5",
    icons: [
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
  };
}
