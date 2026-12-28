"use client";

import { useState } from "react";

type Props = { url: string; title: string; label?: string };

export function ShareButton({ url, title, label = "Bagikan" }: Props) {
  const [status, setStatus] = useState("");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Tautan tersalin.");
    } catch {
      setStatus(`Salin tautan ini: ${url}`);
    }
  }

  async function handleShare() {
    if (typeof navigator.share !== "function") return copyLink();
    try {
      await navigator.share({ title, url });
    } catch (error) {
      const isCancelled = error instanceof DOMException && error.name === "AbortError";
      if (!isCancelled) await copyLink();
    }
  }

  return (
    <span className="bagikan">
      <button type="button" onClick={handleShare}>{label}</button>
      <span role="status">{status}</span>
    </span>
  );
}
