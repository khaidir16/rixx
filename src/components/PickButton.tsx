"use client";

import { useOrder } from "@/components/OrderProvider";
import type { ServiceId } from "@/data/services";

export function PickButton({ id, name }: { id: ServiceId; name: string }) {
  const { selected, toggle } = useOrder();
  const isPicked = selected.includes(id);
  const label = isPicked ? "Hapus dari nota" : "Tambah ke nota";

  return (
    <button className="pilih" type="button" data-dipilih={isPicked} aria-label={`${label}: ${name}`} onClick={() => toggle(id)}>
      {label}
    </button>
  );
}
