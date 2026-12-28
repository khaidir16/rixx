import type { SocialIconName } from "@/components/SocialIcon";
import { WHATSAPP } from "@/lib/order";

export const SITE_URL = "https://khaidir16.github.io/rixx/";
export const PORTFOLIO_URL = "https://khaidir16.github.io/";
export const GITHUB_URL = "https://github.com/khaidir16";
export const EMAIL = "ammuparocca@gmail.com";
export const WHATSAPP_LABEL = "0857-5028-1871";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP}`;

type Social = { icon: SocialIconName; name: string; handle: string; href: string };

export const SOCIALS: readonly Social[] = [
  { icon: "instagram", name: "Instagram", handle: "@rixx_166", href: "https://www.instagram.com/rixx_166/" },
  { icon: "linkedin", name: "LinkedIn", handle: "Muh. Khaidir Nur", href: "https://www.linkedin.com/in/muh-khaidir-nur-42b640371/" },
  { icon: "github", name: "GitHub", handle: "khaidir16", href: GITHUB_URL },
  { icon: "whatsapp", name: "WhatsApp", handle: WHATSAPP_LABEL, href: WHATSAPP_URL },
];
