"use client";

import type { ReactNode } from "react";

import { ShareButton } from "@/components/ShareButton";
import { SITE_URL } from "@/data/contact";
import { THEMES } from "@/data/invitation";
import { GUEST_LIMIT, NAME_LIMIT, invitationQuery, isValidDate } from "@/lib/invitation";
import type { Invitation } from "@/lib/invitation";
import { sitePath } from "@/lib/paths";

import styles from "./invitation.module.css";

type Props = { value: Invitation; onChange: (value: Invitation) => void; controls: ReactNode; children: ReactNode };

export function InvitationEditor({ value, onChange, controls, children }: Props) {
  const url = `${SITE_URL}contoh/undangan/?${invitationQuery(value)}`;

  return (
    <aside className={styles.editor} aria-label="Coba contoh undangan">
      {controls}
      <details>
        <summary>Ini contoh, ubah isinya</summary>
        <div className={styles.fields}>
          <label>Mempelai pria<input value={value.first} maxLength={NAME_LIMIT} onChange={(event) => onChange({ ...value, first: event.target.value })} /></label>
          <label>Mempelai wanita<input value={value.second} maxLength={NAME_LIMIT} onChange={(event) => onChange({ ...value, second: event.target.value })} /></label>
          <label>
            Tanggal acara
            <input
              type="date"
              max="9999-12-31"
              value={value.date}
              onChange={(event) => isValidDate(event.target.value) && onChange({ ...value, date: event.target.value })}
            />
          </label>
          <label>Nama tamu<input value={value.guest} maxLength={GUEST_LIMIT} onChange={(event) => onChange({ ...value, guest: event.target.value })} /></label>
        </div>
        <fieldset className={styles.themes}>
          <legend>Warna</legend>
          {THEMES.map(({ id, label }) => (
            <label key={id} data-warna={id}>
              <input type="radio" name="warna" checked={value.theme === id} onChange={() => onChange({ ...value, theme: id })} />
              {label}
            </label>
          ))}
        </fieldset>
        {children}
        <div className={styles.actions}>
          <ShareButton url={url} title={`Contoh undangan ${value.first} & ${value.second}`} label="Bagikan contoh ini" />
          <a href={sitePath("/?layanan=undangan-digital#nota")}>Pesan undangan</a>
        </div>
      </details>
    </aside>
  );
}
