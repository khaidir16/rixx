"use client";

import { useOrder } from "@/components/OrderProvider";
import { SERVICE_QUESTIONS } from "@/data/service-questions";
import type { ServiceId } from "@/data/services";

export function ServiceQuestions({ id, service }: { id: ServiceId; service: string }) {
  const { draft, update } = useOrder();
  const questions = SERVICE_QUESTIONS[id];
  if (questions.length === 0) return null;

  return (
    <div className="rincian" role="group" aria-label={`Rincian ${service}`}>
      {questions.map((question) => (
        <label key={question.id}>
          <span>{question.label}</span>
          <select
            value={draft.answers[question.id] ?? ""}
            onChange={(event) => update({ answers: { ...draft.answers, [question.id]: event.target.value } })}
          >
            <option value="">Belum tahu</option>
            {question.options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}
