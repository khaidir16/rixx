"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { GUEST_LIMIT, buildReply } from "@/lib/invitation";
import type { Invitation } from "@/lib/invitation";

import styles from "./invitation.module.css";

export function ReplyForm({ invitation }: { invitation: Invitation }) {
  const [name, setName] = useState<string | null>(null);
  const [isComing, setIsComing] = useState(true);
  const guest = name ?? invitation.guest;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    window.open(`https://wa.me/?text=${encodeURIComponent(buildReply(invitation, guest, isComing))}`, "_blank", "noopener");
  }

  return (
    <form className={styles.reply} onSubmit={handleSubmit}>
      <label>Nama Anda<input value={guest} maxLength={GUEST_LIMIT} autoComplete="name" onChange={(event) => setName(event.target.value)} /></label>
      <fieldset>
        <legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" checked={isComing} onChange={() => setIsComing(true)} />Akan hadir</label>
        <label><input type="radio" name="hadir" checked={!isComing} onChange={() => setIsComing(false)} />Belum bisa hadir</label>
      </fieldset>
      <button type="submit">Kirim lewat WhatsApp</button>
      <p>Pada contoh ini Anda memilih sendiri penerimanya. Di undangan asli, pesannya masuk ke nomor pengantin.</p>
    </form>
  );
}
