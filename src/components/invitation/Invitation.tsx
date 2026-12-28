"use client";

import { useEffect, useRef, useState } from "react";

import { DEFAULT_INVITATION, buildCalendar, formatDate, parseInvitation } from "@/lib/invitation";

import { Countdown } from "./Countdown";
import { InvitationEditor } from "./InvitationEditor";
import { ReplyForm } from "./ReplyForm";
import styles from "./invitation.module.css";

const EVENTS = [
  { name: "Akad nikah", time: "08.00–10.00 WITA" },
  { name: "Resepsi", time: "11.00–14.00 WITA" },
] as const;

export function Invitation() {
  const [invitation, setInvitation] = useState(DEFAULT_INVITATION);
  const [isOpen, setIsOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setInvitation(parseInvitation(location.search, new Date()));
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (isOpen) titleRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  function handleSaveDate() {
    const file = new Blob([buildCalendar(invitation, new Date())], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "undangan.ics";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const { first, second, date, guest } = invitation;

  return (
    <div className={styles.root} data-terbuka={isOpen}>
      <section className={styles.cover} inert={isOpen} aria-label="Sampul undangan">
        <div className={styles.door} />
        <div className={styles.door} />
        <div className={styles.panel}>
          <p>Undangan pernikahan</p>
          <p className={styles.coverNames}>{first} <span>&amp;</span>&nbsp;{second}</p>
          <p>Kepada Yth.<br /><strong>{guest || "Bapak/Ibu/Saudara/i"}</strong></p>
          <button type="button" onClick={() => setIsOpen(true)}>Buka undangan</button>
        </div>
      </section>

      <main className={styles.content} inert={isReady && !isOpen}>
        <section className={styles.opening}>
          <p>Dengan senang hati kami mengundang Anda ke pernikahan</p>
          <h1 ref={titleRef} tabIndex={-1}>{first} <span>&amp;</span>&nbsp;{second}</h1>
          <p className={styles.date}>{formatDate(date)}</p>
          <Countdown date={date} />
        </section>

        <section className={styles.events} aria-labelledby="judul-acara">
          <h2 id="judul-acara">Acara</h2>
          <ul>
            {EVENTS.map(({ name, time }) => (
              <li key={name}><h3>{name}</h3><p>{time}</p><p>Gedung Contoh, Makassar</p></li>
            ))}
          </ul>
          <button type="button" onClick={handleSaveDate}>Simpan ke kalender</button>
        </section>

        <section className={styles.confirm} aria-labelledby="judul-hadir">
          <h2 id="judul-hadir">Konfirmasi kehadiran</h2>
          <ReplyForm invitation={invitation} />
        </section>
      </main>

      {isOpen && <InvitationEditor value={invitation} onChange={setInvitation} />}
    </div>
  );
}
