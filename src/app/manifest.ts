import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tasta — studio digital din Chișinău",
    short_name: SITE.name,
    description: SITE.description,
    lang: "ro",
    start_url: "/",
    scope: "/",
    display: "browser",
    background_color: "#F4F0E7",
    theme_color: "#F4F0E7",
    categories: ["business", "productivity"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/logo.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
