import { SERVICES } from "../data/services.ts";

export const WHATSAPP = "6285750281871";

export type Order = {
  name?: string;
  services?: readonly string[];
  detail?: string;
  deadline?: string;
};

export type OrderErrors = { services?: string; detail?: string };

const clean = (value: string | undefined) => (value ?? "").trim();

const pickServices = (ids: readonly string[]) => SERVICES.filter(({ id }) => ids.includes(id));

export function validateOrder({ services = [], detail }: Order): OrderErrors {
  return {
    ...(pickServices(services).length === 0 && { services: "Pilih minimal satu layanan." }),
    ...(clean(detail) === "" && { detail: "Tulis singkat apa yang Anda butuhkan." }),
  };
}

export function buildMessage({ name, services = [], detail, deadline }: Order): string {
  const items = pickServices(services).map(({ orderLabel }) => `- ${orderLabel}`);
  const sender = clean(name);

  return [
    sender ? `Halo RIXX, saya ${sender}.` : "Halo RIXX.",
    items.length ? `\nSaya mau pesan:\n${items.join("\n")}` : "",
    clean(detail) ? `\nKebutuhan: ${clean(detail)}` : "",
    clean(deadline) ? `Tenggat: ${clean(deadline)}` : "",
    "\nMohon info harga dan waktu pengerjaannya.",
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
