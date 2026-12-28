export const WHATSAPP = "6285750281871";

export const SERVICES = Object.freeze({
  website: "Website",
  paper: "Pendampingan paper SINTA/Scopus",
  mobile: "Aplikasi Android/iPhone",
  data: "Dasbor data & machine learning",
  belajar: "Media pembelajaran interaktif",
  undangan: "Undangan digital",
  lain: "Otomasi & permintaan lain",
});

const clean = (value) => String(value ?? "").trim();

export function validateOrder({ services = [], detail } = {}) {
  const known = services.filter((id) => Object.hasOwn(SERVICES, id));
  return {
    ...(known.length === 0 && { services: "Pilih minimal satu layanan." }),
    ...(clean(detail) === "" && { detail: "Tulis singkat apa yang Anda butuhkan." }),
  };
}

export function buildMessage({ name, services = [], detail, deadline } = {}) {
  const items = services
    .filter((id) => Object.hasOwn(SERVICES, id))
    .map((id) => `- ${SERVICES[id]}`);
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

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
