"use client";

import { useEffect, useRef, useState } from "react";

import { SAMPLE_RATE, renderMelody } from "@/lib/melody";

const VOLUME = 0.35;
const FADE_SECONDS = 1.2;
// Menyusun lagu memakan waktu, jadi sampul dibiarkan terbuka dulu.
const START_DELAY_MS = 150;

function startMelody(context: AudioContext) {
  const samples = renderMelody();
  const buffer = context.createBuffer(1, samples.length, SAMPLE_RATE);
  buffer.copyToChannel(samples, 0);
  const gain = context.createGain();
  gain.gain.setValueAtTime(0, context.currentTime);
  gain.gain.linearRampToValueAtTime(VOLUME, context.currentTime + FADE_SECONDS);
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.connect(gain).connect(context.destination);
  source.start();
}

export function useMusic() {
  const contextRef = useRef<AudioContext | null>(null);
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
      void contextRef.current?.close();
      contextRef.current = null;
    },
    [],
  );

  // Harus dipanggil dari klik pengunjung, karena browser memblokir suara otomatis.
  async function play() {
    try {
      setIsPlaying(true);
      if (contextRef.current) {
        await contextRef.current.resume();
        return;
      }
      const context = new AudioContext();
      contextRef.current = context;
      await context.resume();
      await new Promise((resolve) => setTimeout(resolve, START_DELAY_MS));
      if (context.state !== "closed") startMelody(context);
    } catch {
      setIsPlaying(false);
    }
  }

  async function pause() {
    setIsPlaying(false);
    await contextRef.current?.suspend();
  }

  return { isPlaying, play, pause };
}
