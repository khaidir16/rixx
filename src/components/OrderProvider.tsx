"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

import type { ServiceId } from "@/data/services";

type OrderContextValue = { selected: readonly ServiceId[]; toggle: (id: ServiceId) => void };

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<readonly ServiceId[]>([]);
  const toggle = (id: ServiceId) =>
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

  return <OrderContext value={{ selected, toggle }}>{children}</OrderContext>;
}

export function useOrder(): OrderContextValue {
  const value = useContext(OrderContext);
  if (!value) throw new Error("useOrder harus dipakai di dalam OrderProvider");
  return value;
}
