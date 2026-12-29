import type { Price } from "@/data/services";

export function PriceTag({ price: { prefix, amount, unit }, className }: { price: Price; className?: string }) {
  return (
    <p className={className}>
      {prefix} <strong>{amount}</strong>{unit && ` ${unit}`}
    </p>
  );
}
