"use client";

import { useEffect } from "react";

const TARGETS = [
  ".kepala", ".daftar li", ".tahap li", ".riset > div", ".riset li", ".karya__item",
  ".orang__foto", ".orang__teks", ".medsos li", ".tanya details", ".riset-daftar > li", ".jasa-isi li", "[data-muncul]",
].join(",");

// Hanya elemen di bawah layar yang disembunyikan, dan baru setelah JavaScript berjalan.
// Dengan begitu isi halaman tetap terbaca kalau skrip gagal dimuat.
export function ScrollMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter(
      (element) => element.getBoundingClientRect().top > innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter(({ isIntersecting }) => isIntersecting)
          .forEach(({ target }, order) => {
            const element = target as HTMLElement;
            element.style.setProperty("--urut", String(order));
            element.dataset.gerak = "jalan";
            observer.unobserve(element);
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    waiting.forEach((element) => {
      element.dataset.gerak = "tunggu";
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      waiting.forEach((element) => delete element.dataset.gerak);
    };
  }, []);

  return null;
}
