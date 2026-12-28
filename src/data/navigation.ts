import { sitePath } from "@/lib/paths";

export const NAVIGATION = [
  { label: "Layanan", href: sitePath("/#layanan") },
  { label: "Paper", href: sitePath("/#paper") },
  { label: "Riset", href: sitePath("/riset/") },
  { label: "Karya", href: sitePath("/#karya") },
  { label: "Tanya jawab", href: sitePath("/#tanya") },
] as const;
