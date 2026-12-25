import type { MetadataRoute } from "next";
import { STORE_INFO } from "@/lib/storeConfig";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${STORE_INFO.name} — ${STORE_INFO.tagline}`,
    short_name: STORE_INFO.name,
    description: STORE_INFO.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F4",
    theme_color: "#1C1917",
    icons: [
      {
        src: "/icon.png",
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
