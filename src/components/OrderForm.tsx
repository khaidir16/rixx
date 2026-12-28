"use client";

import { Fragment, useRef, useState } from "react";
import type { FormEvent } from "react";

import { useOrder } from "@/components/OrderProvider";
import { ServiceQuestions } from "@/components/ServiceQuestions";
import { WHATSAPP_LABEL, WHATSAPP_URL } from "@/data/contact";
import { SERVICES } from "@/data/services";
import type { ServiceId } from "@/data/services";
import { buildEmailUrl, buildMessage, buildWhatsAppUrl, validateOrder } from "@/lib/order";
import type { OrderErrors } from "@/lib/order";

export function OrderForm() {
  const { draft, update, toggle, clear } = useOrder();
  const [errors, setErrors] = useState<OrderErrors>({});
  const [status, setStatus] = useState("");
  const firstServiceRef = useRef<HTMLInputElement>(null);
  const detailRef = useRef<HTMLTextAreaElement>(null);

  const serviceError = draft.services.length === 0 ? errors.services : undefined;

  function prepareMessage(): string | null {
    const found = validateOrder(draft);
    setErrors(found);
    if (!found.services && !found.detail) return buildMessage(draft);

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

  function handleEmail() {
    const message = prepareMessage();
    if (!message) return;
    window.location.href = buildEmailUrl(message);
    setStatus("Aplikasi email dibuka dengan pesan Anda. Kalau tidak terbuka, pakai tombol Salin pesan.");
  }

  function handleClear() {
    clear();
    setErrors({});
    setStatus("Nota sudah dikosongkan.");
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

  function handleDetailChange(detail: string) {
    setErrors(({ services }) => ({ services }));
    update({ detail });
  }

  return (
    <form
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
          <input
            id="nama"
            name="nama"
            type="text"
            autoComplete="name"
            maxLength={80}
            value={draft.name}
            onChange={(event) => update({ name: event.target.value })}
          />
        </div>

        <fieldset aria-describedby="err-services">
          <legend>Layanan</legend>
          {SERVICES.map(({ id, orderLabel }, index) => (
            <Fragment key={id}>
              <label className="baris">
                <input
                  ref={index === 0 ? firstServiceRef : undefined}
                  type="checkbox"
                  value={id}
                  checked={draft.services.includes(id)}
                  aria-invalid={Boolean(serviceError)}
                  onChange={() => handleToggle(id)}
                />
                <span>{orderLabel}</span>
              </label>
              {draft.services.includes(id) && <ServiceQuestions id={id} service={orderLabel} />}
            </Fragment>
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
            value={draft.detail}
            onChange={(event) => handleDetailChange(event.target.value)}
          />
        </div>
        <p className="galat" id="err-detail" role="alert">{errors.detail}</p>

        <div className="isian">
          <label htmlFor="tenggat">Tenggat</label>
          <input
            id="tenggat"
            name="tenggat"
            type="text"
            maxLength={60}
            placeholder="Boleh dikosongkan"
            value={draft.deadline}
            onChange={(event) => update({ deadline: event.target.value })}
          />
        </div>

        <div className="nota__kaki">
          <button className="tombol" type="submit">Kirim lewat WhatsApp</button>
          <button className="tombol tombol--garis" type="button" data-perlu-js onClick={handleEmail}>Kirim lewat email</button>
          <button className="tombol tombol--garis" type="button" data-perlu-js onClick={handleCopy}>Salin pesan</button>
          <button className="kosongkan" type="button" data-perlu-js onClick={handleClear}>Kosongkan nota</button>
        </div>
        <p className="nota__status" role="status">{status}</p>
      </div>
    </form>
  );
}
