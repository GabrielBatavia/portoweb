import type { MetadataRoute } from "next";
import { config } from "@/data/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: config.author,
    short_name: "Gabriel B. X.",
    description: config.description.short,
    start_url: "/",
    display: "standalone",
    background_color: "#161412",
    theme_color: "#161412",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
