import type { MetadataRoute } from "next";

import { sitePath } from "@/lib/paths";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RIXX, jasa website, aplikasi, dan paper",
    short_name: "RIXX",
    lang: "id",
    start_url: sitePath("/"),
    scope: sitePath("/"),
    display: "standalone",
    background_color: "#fdfdff",
    theme_color: "#2433c9",
    icons: [
      { src: sitePath("/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: sitePath("/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
  };
}
