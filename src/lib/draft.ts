import { SERVICES } from "../data/services.ts";
import type { ServiceId } from "../data/services.ts";

export type Draft = {
  name: string;
  services: readonly ServiceId[];
  detail: string;
  deadline: string;
};

export const EMPTY_DRAFT: Draft = { name: "", services: [], detail: "", deadline: "" };

const text = (value: unknown) => (typeof value === "string" ? value : "");

export function parseDraft(json: string | null): Draft {
  if (!json) return EMPTY_DRAFT;
  try {
    const saved: unknown = JSON.parse(json);
    if (typeof saved !== "object" || saved === null) return EMPTY_DRAFT;
    const { name, services, detail, deadline } = saved as Record<string, unknown>;
    const ids = Array.isArray(services) ? services : [];
    return {
      name: text(name),
      services: SERVICES.map(({ id }) => id).filter((id) => ids.includes(id)),
      detail: text(detail),
      deadline: text(deadline),
    };
  } catch {
    return EMPTY_DRAFT;
  }
}
