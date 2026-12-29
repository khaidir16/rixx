"use client";

import { useId, useRef, useState } from "react";
import type { ChangeEvent } from "react";

import { SONGS } from "@/data/songs";
import type { SongId } from "@/data/songs";
import type { OwnMedia } from "@/lib/media-store";
import { shrinkPhoto } from "@/lib/photo";

import { BlobImage } from "./BlobImage";
import type { PlayResult, Track } from "./use-music";
import styles from "./invitation.module.css";

const GALLERY_LIMIT = 6;
const SONG_LIMIT_MB = 10;
const OWN_SONG = "sendiri";
const OPENING_SONG = "Membuka lagu…";
const PREPARING_PHOTOS = "Menyiapkan foto…";

const PORTRAITS = [
  { key: "groom", label: "Foto mempelai pria" },
  { key: "bride", label: "Foto mempelai wanita" },
] as const;

async function readPhotos(files: File[]) {
  const results = await Promise.allSettled(files.map(shrinkPhoto));
  const photos = results.flatMap((result) => (result.status === "fulfilled" ? [result.value] : []));
  const failed = files.length - photos.length;
  const message = failed > 0 ? `${failed} foto tidak bisa dibaca. Coba format JPG atau PNG.` : "Foto sudah terpasang di undangan.";
  return { photos, message };
}

type FilePickerProps = { label: string; accept: string; isMultiple?: boolean; isDisabled?: boolean; onPick: (files: File[]) => void };

function FilePicker({ label, accept, isMultiple = false, isDisabled = false, onPick }: FilePickerProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const files = [...(event.target.files ?? [])];
    // Dikosongkan supaya berkas yang sama bisa dipilih lagi.
    event.target.value = "";
    if (files.length > 0) onPick(files);
  }

  return (
    <label className={styles.picker}>
      <input type="file" accept={accept} multiple={isMultiple} disabled={isDisabled} onChange={handleChange} />
      {label}
    </label>
  );
}

type Props = {
  song: SongId;
  onSongChange: (song: SongId) => void;
  media: OwnMedia;
  isRemembered: boolean;
  onMediaChange: (change: (current: OwnMedia) => Partial<OwnMedia>) => void;
  onPlay: (track: Track) => Promise<PlayResult>;
};

export function MediaEditor({ song, onSongChange, media, isRemembered, onMediaChange, onPlay }: Props) {
  const [status, setStatus] = useState("");
  const songId = useId();
  // Nomor antrean per tempat foto, supaya proses yang lama tidak menimpa pilihan terbaru.
  const ticketsRef = useRef({ groom: 0, bride: 0, gallery: 0 });
  const hasPhotos = Boolean(media.groom || media.bride || media.gallery.length > 0);

  function handleSongChange(event: ChangeEvent<HTMLSelectElement>) {
    const picked = SONGS.find(({ id }) => id === event.target.value);
    if (!picked) return;
    onMediaChange(() => ({ song: null }));
    onSongChange(picked.id);
    setStatus("");
    void onPlay(picked.id);
  }

  async function handleOwnSong([file]: File[]) {
    if (!file) return;
    if (file.size > SONG_LIMIT_MB * 1_048_576) {
      setStatus(`Lagunya lebih dari ${SONG_LIMIT_MB} MB. Pilih berkas yang lebih kecil.`);
      return;
    }
    setStatus(OPENING_SONG);
    const result = await onPlay(file);
    if (result === "superseded") {
      setStatus((current) => (current === OPENING_SONG ? "" : current));
      return;
    }
    if (result === "failed") {
      setStatus("Lagu ini tidak bisa dibaca. Coba berkas MP3 atau M4A.");
      return;
    }
    onMediaChange(() => ({ song: file }));
    setStatus("Lagu Anda sudah terpasang.");
  }

  async function handlePortrait(key: "groom" | "bride", files: File[]) {
    ticketsRef.current[key] += 1;
    const ticket = ticketsRef.current[key];
    setStatus(PREPARING_PHOTOS);
    const { photos, message } = await readPhotos(files);
    if (ticket !== ticketsRef.current[key]) return;
    if (photos[0]) onMediaChange(() => ({ [key]: photos[0] }));
    setStatus(message);
  }

  async function handleGallery(files: File[]) {
    const ticket = ticketsRef.current.gallery;
    const room = GALLERY_LIMIT - media.gallery.length;
    setStatus(PREPARING_PHOTOS);
    const { photos, message } = await readPhotos(files.slice(0, room));
    if (ticket !== ticketsRef.current.gallery) return;
    onMediaChange(({ gallery }) => ({
      gallery: [...gallery, ...photos.map((blob) => ({ id: crypto.randomUUID(), blob }))].slice(0, GALLERY_LIMIT),
    }));
    setStatus(files.length > room ? `Galeri memuat paling banyak ${GALLERY_LIMIT} foto. Sisanya tidak dipasang.` : message);
  }

  function handleClearPhotos() {
    const { groom, bride, gallery } = ticketsRef.current;
    ticketsRef.current = { groom: groom + 1, bride: bride + 1, gallery: gallery + 1 };
    onMediaChange(() => ({ groom: null, bride: null, gallery: [] }));
    setStatus("Semua foto sudah dihapus.");
  }

  return (
    <div className={styles.media}>
      <div className={styles.song}>
        <label htmlFor={songId}>Lagu</label>
        <select id={songId} value={media.song ? OWN_SONG : song} onChange={handleSongChange}>
          {SONGS.map(({ id, label }) => (
            <option key={id} value={id}>{label}</option>
          ))}
          {media.song && <option value={OWN_SONG}>{media.song.name}</option>}
        </select>
        <FilePicker label="Pakai lagu sendiri" accept="audio/*" onPick={handleOwnSong} />
      </div>

      <div className={styles.photos} role="group" aria-label="Foto">
        {PORTRAITS.map(({ key, label }) => (
          <div key={key}>
            {media[key] && <BlobImage blob={media[key]} alt="" />}
            <FilePicker label={label} accept="image/*" onPick={(files) => handlePortrait(key, files)} />
          </div>
        ))}
        <div>
          {media.gallery.map(({ id, blob }) => <BlobImage key={id} blob={blob} alt="" />)}
          <FilePicker
            label={`Foto galeri (${media.gallery.length}/${GALLERY_LIMIT})`}
            accept="image/*"
            isMultiple
            isDisabled={media.gallery.length >= GALLERY_LIMIT}
            onPick={handleGallery}
          />
        </div>
        {hasPhotos && <button type="button" onClick={handleClearPhotos}>Hapus semua foto</button>}
      </div>

      <p role="status">{status}</p>
      <p>
        Foto dan lagu sendiri hanya tampil di perangkat ini dan tidak ikut di tautan contoh. Di undangan pesanan, semua tamu bisa melihat dan mendengarnya.
        {!isRemembered && " Browser ini tidak bisa menyimpannya, jadi keduanya hilang saat halaman dimuat ulang."}
      </p>
    </div>
  );
}
