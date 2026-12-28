"use client";

import { ShareButton } from "@/components/ShareButton";
import { SITE_URL } from "@/data/contact";
import { GUEST_LIMIT, NAME_LIMIT, invitationQuery, isValidDate } from "@/lib/invitation";
import type { Invitation } from "@/lib/invitation";
import { sitePath } from "@/lib/paths";

import styles from "./invitation.module.css";

type Props = { value: Invitation; onChange: (value: Invitation) => void };

export function InvitationEditor({ value, onChange }: Props) {
  const url = `${SITE_URL}contoh/undangan/?${invitationQuery(value)}`;

  return (
    <aside className={styles.editor} aria-label="Coba contoh undangan">
      <details>
        <summary>Ini contoh. Coba dengan nama Anda</summary>
        <div className={styles.fields}>
          <label>Nama pertama<input value={value.first} maxLength={NAME_LIMIT} onChange={(event) => onChange({ ...value, first: event.target.value })} /></label>
          <label>Nama kedua<input value={value.second} maxLength={NAME_LIMIT} onChange={(event) => onChange({ ...value, second: event.target.value })} /></label>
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
        <div className={styles.actions}>
          <ShareButton url={url} title={`Contoh undangan ${value.first} & ${value.second}`} label="Bagikan contoh ini" />
          <a href={sitePath("/?layanan=undangan-digital#nota")}>Pesan undangan</a>
        </div>
      </details>
    </aside>
  );
}
