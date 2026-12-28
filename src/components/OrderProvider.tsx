"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

import { EMPTY_DRAFT, parseDraft } from "@/lib/draft";
import type { Draft } from "@/lib/draft";
import type { ServiceId } from "@/data/services";

const STORAGE_KEY = "rixx-nota";

type OrderContextValue = {
  draft: Draft;
  update: (patch: Partial<Draft>) => void;
  toggle: (id: ServiceId) => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

// Sebagian browser memblokir sessionStorage. Nota tetap berfungsi, hanya tidak diingat.
function loadDraft(): Draft {
  try {
    return parseDraft(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return EMPTY_DRAFT;
  }
}

function saveDraft(draft: Draft) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    return;
  }
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setDraft(loadDraft());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) saveDraft(draft);
  }, [draft, isLoaded]);

  const update = (patch: Partial<Draft>) => setDraft((current) => ({ ...current, ...patch }));
  const toggle = (id: ServiceId) =>
    setDraft((current) => ({
      ...current,
      services: current.services.includes(id) ? current.services.filter((item) => item !== id) : [...current.services, id],
    }));

  return <OrderContext value={{ draft, update, toggle }}>{children}</OrderContext>;
}

export function useOrder(): OrderContextValue {
  const value = useContext(OrderContext);
  if (!value) throw new Error("useOrder harus dipakai di dalam OrderProvider");
  return value;
}
