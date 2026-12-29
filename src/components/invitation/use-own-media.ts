"use client";

import { useEffect, useState } from "react";

import { EMPTY_MEDIA, loadMedia, saveMedia } from "@/lib/media-store";
import type { OwnMedia } from "@/lib/media-store";

export function useOwnMedia() {
  const [media, setMedia] = useState(EMPTY_MEDIA);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isRemembered, setIsRemembered] = useState(true);
  const [isChanged, setIsChanged] = useState(false);

  // Sebagian browser menolak penyimpanan. Foto dan lagu tetap tampil, tetapi hilang saat dimuat ulang.
  useEffect(() => {
    loadMedia()
      .then(setMedia)
      .catch(() => setIsRemembered(false))
      .finally(() => setIsLoaded(true));
  }, []);

  useEffect(() => {
    // Hanya disimpan setelah diubah, supaya kegagalan membaca tidak menimpa simpanan lama.
    if (!isChanged) return;
    saveMedia(media)
      .then(() => setIsRemembered(true))
      .catch(() => setIsRemembered(false));
  }, [media, isChanged]);

  function update(change: (current: OwnMedia) => Partial<OwnMedia>) {
    setMedia((current) => ({ ...current, ...change(current) }));
    setIsChanged(true);
  }

  return { media, isLoaded, isRemembered, update };
}
