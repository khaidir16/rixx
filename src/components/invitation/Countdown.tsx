"use client";

import { useEffect, useState } from "react";

import { timeRemaining } from "@/lib/invitation";

import styles from "./invitation.module.css";

const UNITS = [
  { key: "days", label: "hari" },
  { key: "hours", label: "jam" },
  { key: "minutes", label: "menit" },
  { key: "seconds", label: "detik" },
] as const;

export function Countdown({ date }: { date: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!now) return <div className={styles.countdown} />;

  const remaining = timeRemaining(date, now);
  if (!remaining) return <p className={styles.passed}>Acara sudah berlangsung.</p>;

  return (
    <div className={styles.countdown} role="timer" aria-label="Hitung mundur ke hari acara">
      {UNITS.map(({ key, label }) => (
        <div key={key}>
          <strong>{remaining[key]}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
