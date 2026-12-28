"use client";

import { useState } from "react";

import { ExternalLink } from "@/components/ExternalLink";
import { PAPERS } from "@/data/papers";

const LANGUAGES = [
  { code: "id", label: "Indonesia" },
  { code: "en", label: "English" },
] as const;

type Language = (typeof LANGUAGES)[number]["code"];

export function AbstractList() {
  const [language, setLanguage] = useState<Language>("id");

  return (
    <>
      <div className="bahasa" role="group" aria-label="Bahasa abstrak">
        <span aria-hidden="true">Bahasa abstrak</span>
        {LANGUAGES.map(({ code, label }) => (
          <button key={code} type="button" lang={code} aria-pressed={language === code} onClick={() => setLanguage(code)}>
            {label}
          </button>
        ))}
      </div>

      <ul className="riset-daftar">
        {PAPERS.map(({ id, title, originalTitle, abstract, link }) => (
          <li id={id} key={id}>
            <div>
              <h2>{title}</h2>
              {link && <p><ExternalLink href={link.href}>{link.label}</ExternalLink></p>}
            </div>
            <div className="abstrak">
              <h3 lang="en">{originalTitle}</h3>
              {LANGUAGES.map(({ code }) => (
                <p key={code} lang={code} hidden={language !== code} data-abstrak={code}>{abstract[code]}</p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
