"use client";

import { useEffect, useState } from "react";

import { useOrder } from "@/components/OrderProvider";

export function OrderBar() {
  const count = useOrder().draft.services.length;
  const [isFormVisible, setIsFormVisible] = useState(true);

  useEffect(() => {
    const form = document.getElementById("nota");
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setIsFormVisible(entry?.isIntersecting ?? true));
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  if (isFormVisible || count === 0) return null;

  return (
    <aside className="bar" aria-label="Isi nota">
      <span role="status">{count} layanan di nota</span>
      <a className="tombol" href="#nota">Lanjut isi nota</a>
    </aside>
  );
}
