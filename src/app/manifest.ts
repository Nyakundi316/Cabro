import type { MetadataRoute } from "next";
import { site } from "@/site.config";

// Lets phones save the site to the home screen with the N mark from the logo as its icon
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: "Cabro blocks, concrete products, delivery and professional paving installation in Kenya.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf7f2",
    theme_color: "#1f2326",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
