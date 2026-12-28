import type { Metadata } from "next";

import { SITE_URL } from "@/data/contact";

type PageInfo = { title: string; description: string; path?: string };

export function pageMetadata({ title, description, path = "" }: PageInfo): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "RIXX", type: "website", locale: "id_ID", images: `${SITE_URL}og.png` },
  };
}
