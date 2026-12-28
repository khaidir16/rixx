import { EMAIL } from "../data/email.ts";
import { SERVICE_QUESTIONS } from "../data/service-questions.ts";
import { SERVICES } from "../data/services.ts";
import type { ServiceId } from "../data/services.ts";

export const WHATSAPP = "6285750281871";

export type Order = {
  name?: string;
  services?: readonly string[];
  answers?: Readonly<Record<string, string>>;
  detail?: string;
  deadline?: string;
};

export type OrderErrors = { services?: string; detail?: string };

const clean = (value: string | undefined) => (value ?? "").trim();

const pickServices = (ids: readonly string[]) => SERVICES.filter(({ id }) => ids.includes(id));

function describeAnswers(id: ServiceId, answers: Readonly<Record<string, string>>): string {
  const filled = SERVICE_QUESTIONS[id].filter((question) => answers[question.id]);
  if (filled.length === 0) return "";
  return ` (${filled.map((question) => `${question.label.toLowerCase()}: ${answers[question.id]}`).join(", ")})`;
}

export function validateOrder({ services = [], detail }: Order): OrderErrors {
  return {
    ...(pickServices(services).length === 0 && { services: "Pilih minimal satu layanan." }),
    ...(clean(detail) === "" && { detail: "Tulis singkat apa yang Anda butuhkan." }),
  };
}

export function buildMessage({ name, services = [], answers = {}, detail, deadline }: Order): string {
  const items = pickServices(services).map(({ id, orderLabel }) => `- ${orderLabel}${describeAnswers(id, answers)}`);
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

export function buildEmailUrl(message: string): string {
  return `mailto:${EMAIL}?subject=${encodeURIComponent("Pesanan jasa RIXX")}&body=${encodeURIComponent(message.replace(/\n/g, "\r\n"))}`;
}
