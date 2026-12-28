import type { MetadataRoute } from "next";
import { description, siteName } from "./site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: "EVA",
    description,
    lang: "pt-BR",
    start_url: "/",
    display: "browser",
    background_color: "#f8f6ef",
    theme_color: "#071f39",
    icons: [{ src: "/icon.png", sizes: "192x192", type: "image/png" }],
  };
}
