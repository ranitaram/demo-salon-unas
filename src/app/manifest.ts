import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name.slice(0, 12),
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fbf7fb",
    theme_color: "#E85D9A",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
