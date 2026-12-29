"use client";

import { useEffect, useRef, useState } from "react";

import type { SongId } from "@/data/songs";
import { SAMPLE_RATE, renderSong } from "@/lib/melody";

export type Track = SongId | File;
// "superseded" berarti pengunjung sudah memilih lagu lain sebelum lagu ini siap.
export type PlayResult = "started" | "superseded" | "failed";
type Playback = { track: Track; source: AudioBufferSourceNode; gain: GainNode };

const VOLUME = 0.35;
const FADE_IN_SECONDS = 1.2;
const FADE_OUT_SECONDS = 0.4;
// Menyusun lagu memakan waktu, jadi layar dibiarkan berubah dulu.
const RENDER_DELAY_MS = 150;

async function loadBuffer(context: AudioContext, track: Track): Promise<AudioBuffer> {
  if (typeof track !== "string") return context.decodeAudioData(await track.arrayBuffer());
  await new Promise((resolve) => setTimeout(resolve, RENDER_DELAY_MS));
  const samples = renderSong(track);
  const buffer = context.createBuffer(1, samples.length, SAMPLE_RATE);
  buffer.copyToChannel(samples, 0);
  return buffer;
}

function start(context: AudioContext, track: Track, buffer: AudioBuffer): Playback {
  const gain = context.createGain();
  gain.gain.setValueAtTime(0, context.currentTime);
  gain.gain.linearRampToValueAtTime(VOLUME, context.currentTime + FADE_IN_SECONDS);
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.connect(gain).connect(context.destination);
  source.start();
  return { track, source, gain };
}

function stop(context: AudioContext, { source, gain }: Playback) {
  const end = context.currentTime + FADE_OUT_SECONDS;
  gain.gain.cancelScheduledValues(context.currentTime);
  gain.gain.setValueAtTime(gain.gain.value, context.currentTime);
  gain.gain.linearRampToValueAtTime(0, end);
  source.stop(end);
}

export function useMusic() {
  const contextRef = useRef<AudioContext | null>(null);
  const playbackRef = useRef<Playback | null>(null);
  const requestRef = useRef(0);
  const isWantedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const handleVisibility = () => {
      const context = contextRef.current;
      if (!context) return;
      if (document.hidden) void context.suspend();
      else if (isPlaying) void context.resume();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [isPlaying]);

  useEffect(
    () => () => {
      requestRef.current += 1;
      void contextRef.current?.close();
      contextRef.current = null;
      playbackRef.current = null;
    },
    [],
  );

  // Harus dipanggil dari klik pengunjung, karena browser memblokir suara otomatis.
  async function play(track: Track): Promise<PlayResult> {
    requestRef.current += 1;
    const request = requestRef.current;
    const wasWanted = isWantedRef.current;
    isWantedRef.current = true;
    try {
      contextRef.current ??= new AudioContext();
      const context = contextRef.current;
      const isCurrent = playbackRef.current?.track === track;
      // Kalau musik sedang dijeda, lagu lama jangan ikut berbunyi selagi lagu baru disiapkan.
      if (isCurrent || wasWanted || !playbackRef.current) {
        setIsPlaying(true);
        await context.resume();
      }
      if (isCurrent) return "started";

      const buffer = await loadBuffer(context, track);
      if (request !== requestRef.current) return "superseded";
      if (playbackRef.current) stop(context, playbackRef.current);
      playbackRef.current = start(context, track, buffer);
      if (isWantedRef.current) {
        setIsPlaying(true);
        await context.resume();
      }
      return "started";
    } catch {
      if (request !== requestRef.current) return "superseded";
      isWantedRef.current = isWantedRef.current && wasWanted && playbackRef.current !== null;
      setIsPlaying(isWantedRef.current);
      return "failed";
    }
  }

  async function pause() {
    isWantedRef.current = false;
    setIsPlaying(false);
    await contextRef.current?.suspend();
  }

  return { isPlaying, play, pause };
}
