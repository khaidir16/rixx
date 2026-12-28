"use client";

import { useEffect, useRef } from "react";

import { NAVIGATION } from "@/data/navigation";

// <details> dipakai supaya menu tetap bisa dibuka tanpa JavaScript.
export function MobileMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => menuRef.current?.removeAttribute("open");
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menuRef.current?.open) return;
      close();
      menuRef.current.querySelector("summary")?.focus();
    };
    const handleClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) close();
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <details className="menu" ref={menuRef}>
      <summary>Menu</summary>
      <nav aria-label="Navigasi ponsel">
        {NAVIGATION.map(({ label, href }) => (
          <a key={href} href={href} onClick={() => menuRef.current?.removeAttribute("open")}>{label}</a>
        ))}
      </nav>
    </details>
  );
}
