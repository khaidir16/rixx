import { SERVICE_QUESTIONS } from "../data/service-questions.ts";
import { SERVICES } from "../data/services.ts";
import type { ServiceId } from "../data/services.ts";

export type Draft = {
  name: string;
  services: readonly ServiceId[];
  answers: Readonly<Record<string, string>>;
  detail: string;
  deadline: string;
};

export const EMPTY_DRAFT: Draft = { name: "", services: [], answers: {}, detail: "", deadline: "" };

const text = (value: unknown) => (typeof value === "string" ? value : "");

function parseAnswers(value: unknown): Draft["answers"] {
  if (typeof value !== "object" || value === null) return {};
  const saved = value as Record<string, unknown>;
  const known = Object.values(SERVICE_QUESTIONS)
    .flat()
    .filter(({ id, options }) => options.includes(text(saved[id])));
  return Object.fromEntries(known.map(({ id }) => [id, text(saved[id])]));
}

export function parseDraft(json: string | null): Draft {
  if (!json) return EMPTY_DRAFT;
  try {
    const saved: unknown = JSON.parse(json);
    if (typeof saved !== "object" || saved === null) return EMPTY_DRAFT;
    const { name, services, answers, detail, deadline } = saved as Record<string, unknown>;
    const ids = Array.isArray(services) ? services : [];
    return {
      name: text(name),
      services: SERVICES.map(({ id }) => id).filter((id) => ids.includes(id)),
      answers: parseAnswers(answers),
      detail: text(detail),
      deadline: text(deadline),
    };
  } catch {
    return EMPTY_DRAFT;
  }
}

// Tautan seperti ?layanan=website langsung mencentang layanannya di nota.
export function addRequestedService(draft: Draft, search: string): Draft {
  const slug = new URLSearchParams(search).get("layanan");
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service || draft.services.includes(service.id)) return draft;
  return { ...draft, services: [...draft.services, service.id] };
}
