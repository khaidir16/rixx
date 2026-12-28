import type { MetadataRoute } from "next";

import { SITE_URL } from "@/data/contact";
import { SERVICES } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "riset/", "contoh/undangan/", ...SERVICES.map(({ slug }) => `layanan/${slug}/`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
