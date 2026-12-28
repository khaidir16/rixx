"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";

import { useOrder } from "@/components/OrderProvider";
import { WHATSAPP_LABEL, WHATSAPP_URL } from "@/data/contact";
import { SERVICES } from "@/data/services";
import type { ServiceId } from "@/data/services";
import { buildMessage, buildWhatsAppUrl, validateOrder } from "@/lib/order";
import type { OrderErrors } from "@/lib/order";

export function OrderForm() {
  const { selected, toggle } = useOrder();
  const [errors, setErrors] = useState<OrderErrors>({});
  const [status, setStatus] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const firstServiceRef = useRef<HTMLInputElement>(null);
  const detailRef = useRef<HTMLTextAreaElement>(null);

  const serviceError = selected.length === 0 ? errors.services : undefined;

  function prepareMessage(): string | null {
    if (!formRef.current) return null;
    const data = new FormData(formRef.current);
    const order = {
      name: String(data.get("nama") ?? ""),
      services: selected,
      detail: String(data.get("text") ?? ""),
      deadline: String(data.get("tenggat") ?? ""),
    };
    const found = validateOrder(order);
    setErrors(found);
    if (!found.services && !found.detail) return buildMessage(order);

    setStatus("");
    (found.services ? firstServiceRef : detailRef).current?.focus();
    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = prepareMessage();
    if (!message) return;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener");
    setStatus("WhatsApp dibuka di tab baru. Tekan kirim di sana. Kalau tidak terbuka, pakai tombol Salin pesan.");
  }

  async function handleCopy() {
    const message = prepareMessage();
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setStatus(`Pesan tersalin. Tempel di chat WhatsApp ${WHATSAPP_LABEL}.`);
    } catch {
      setStatus("Browser menolak akses salin. Pakai tombol Kirim lewat WhatsApp.");
    }
  }

  function handleToggle(id: ServiceId) {
    setErrors(({ detail }) => ({ detail }));
    toggle(id);
  }

  return (
    <form
      ref={formRef}
      className="nota"
      id="nota"
      action={WHATSAPP_URL}
      method="get"
      target="_blank"
      noValidate
      aria-labelledby="judul-nota"
      onSubmit={handleSubmit}
    >
      <div className="nota__lembar">
        <div className="nota__kop">
          <h2 id="judul-nota">Nota pesanan</h2>
          <p>RIXX, Makassar<br />WA {WHATSAPP_LABEL}</p>
        </div>

        <noscript>
          <p>JavaScript tidak aktif, jadi hanya kolom Kebutuhan yang terkirim. Tulis juga nama, layanan, dan tenggat di sana.</p>
        </noscript>

        <div className="isian">
          <label htmlFor="nama">Nama</label>
          <input id="nama" name="nama" type="text" autoComplete="name" maxLength={80} />
        </div>

        <fieldset aria-describedby="err-services">
          <legend>Layanan</legend>
          {SERVICES.map(({ id, orderLabel }, index) => (
            <label className="baris" key={id}>
              <input
                ref={index === 0 ? firstServiceRef : undefined}
                type="checkbox"
                value={id}
                checked={selected.includes(id)}
                aria-invalid={Boolean(serviceError)}
                onChange={() => handleToggle(id)}
              />
              <span>{orderLabel}</span>
            </label>
          ))}
        </fieldset>
        <p className="galat" id="err-services" role="alert">{serviceError}</p>

        <div className="isian isian--tinggi">
          <label htmlFor="kebutuhan">Kebutuhan</label>
          <textarea
            ref={detailRef}
            id="kebutuhan"
            name="text"
            rows={3}
            maxLength={1000}
            required
            aria-invalid={Boolean(errors.detail)}
            aria-describedby="err-detail"
            placeholder="Contoh: website profil usaha, 4 halaman"
            onChange={() => errors.detail && setErrors(({ services }) => ({ services }))}
          />
        </div>
        <p className="galat" id="err-detail" role="alert">{errors.detail}</p>

        <div className="isian">
          <label htmlFor="tenggat">Tenggat</label>
          <input id="tenggat" name="tenggat" type="text" maxLength={60} placeholder="Boleh dikosongkan" />
        </div>

        <div className="nota__kaki">
          <button className="tombol" type="submit">Kirim lewat WhatsApp</button>
          <button className="tombol tombol--garis" type="button" data-salin onClick={handleCopy}>Salin pesan</button>
        </div>
        <p className="nota__status" role="status">{status}</p>
      </div>
    </form>
  );
}
