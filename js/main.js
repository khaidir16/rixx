import { buildMessage, buildWhatsAppUrl, validateOrder } from "./order.js";

const form = document.querySelector("#nota");
const status = form.querySelector("[data-status]");
const bar = document.querySelector("[data-bar]");
const barText = bar.querySelector("[data-bar-text]");
const checks = [...form.querySelectorAll("input[type=checkbox]")];
const pickers = [...document.querySelectorAll("[data-pilih]")];
const errors = {
  services: { box: form.querySelector("#err-services"), field: checks[0], group: checks },
  detail: { box: form.querySelector("#err-detail"), field: form.elements.text, group: [form.elements.text] },
};

let notaVisible = true;

const readOrder = () => ({
  name: form.querySelector("#nama").value,
  services: checks.filter((c) => c.checked).map((c) => c.value),
  detail: form.elements.text.value,
  deadline: form.querySelector("#tenggat").value,
});

function renderSelection() {
  const { services } = readOrder();
  pickers.forEach((button) => {
    const picked = services.includes(button.dataset.pilih);
    const label = picked ? "Hapus dari nota" : "Tambah ke nota";
    button.dataset.dipilih = String(picked);
    button.querySelector("[data-label]").textContent = label;
    button.setAttribute("aria-label", `${label}: ${button.dataset.nama}`);
  });
  barText.textContent = `${services.length} layanan di nota`;
  bar.hidden = notaVisible || services.length === 0;
}

function renderErrors(found) {
  Object.entries(errors).forEach(([key, { box, group }]) => {
    box.textContent = found[key] ?? "";
    group.forEach((el) => el.setAttribute("aria-invalid", String(key in found)));
  });
}

function checkOrder() {
  const order = readOrder();
  const found = validateOrder(order);
  renderErrors(found);
  const [first] = Object.keys(found);
  if (first) {
    status.textContent = "";
    errors[first].field.focus();
    return null;
  }
  return buildMessage(order);
}

pickers.forEach((button) =>
  button.addEventListener("click", () => {
    const box = checks.find((c) => c.value === button.dataset.pilih);
    box.checked = !box.checked;
    box.dispatchEvent(new Event("change", { bubbles: true }));
  })
);

form.addEventListener("change", (event) => {
  if (event.target.type !== "checkbox") return;
  if (event.target.checked) errors.services.box.textContent = "";
  checks.forEach((c) => c.setAttribute("aria-invalid", "false"));
  renderSelection();
});

form.elements.text.addEventListener("input", () => {
  errors.detail.box.textContent = "";
  form.elements.text.setAttribute("aria-invalid", "false");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = checkOrder();
  if (!message) return;
  window.open(buildWhatsAppUrl(message), "_blank", "noopener");
  status.textContent = "WhatsApp dibuka di tab baru. Tekan kirim di sana. Kalau tidak terbuka, pakai tombol Salin pesan.";
});

form.querySelector("[data-salin]").addEventListener("click", async () => {
  const message = checkOrder();
  if (!message) return;
  try {
    await navigator.clipboard.writeText(message);
    status.textContent = "Pesan tersalin. Tempel di chat WhatsApp 0857-5028-1871.";
  } catch {
    status.textContent = "Browser menolak akses salin. Pakai tombol Kirim lewat WhatsApp.";
  }
});

new IntersectionObserver(([entry]) => {
  notaVisible = entry.isIntersecting;
  renderSelection();
}).observe(form);

document.documentElement.classList.add("js");
form.noValidate = true;
renderSelection();
