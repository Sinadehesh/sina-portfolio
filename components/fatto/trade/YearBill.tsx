"use client";

import { useState, type CSSProperties } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { Said, yearBill } from "@/lib/fatto-trades";
import Digits from "./Digits";

/** Whole hundreds read faster; small amounts keep their tens. */
const tidy = (n: number) => (n < 1000 ? Math.round(n / 10) * 10 : Math.round(n / 100) * 100);

/**
 * Hotels: what each booking site takes in a year, printed as a bill. Names and amounts can be read
 * without touching anything; the visitor's own numbers go in underneath.
 */
export default function YearBill({ copy, lang }: { copy: Said<typeof yearBill>; lang: FattoLang }) {
  const [at, setAt] = useState(0);
  const [mine, setMine] = useState<{ nights?: number; price?: number }>({});
  const kind = copy.kinds[at];
  const nights = mine.nights ?? kind.nights.start;
  const price = mine.price ?? kind.price.start;
  const parts = kind.sites.reduce((sum, s) => sum + s.part, 0);
  const lines = kind.sites.map((s) => ({ name: s.name, euro: tidy((nights * s.part * 12 * price * s.rate) / parts / 100) }));
  const most = Math.max(...lines.map((l) => l.euro));
  const percent = (rate: number) => `${lang === "it" ? String(rate).replace(".", ",") : rate}%`;
  const knobs = [
    { id: "nights" as const, label: copy.nights, value: nights, shown: String(nights), ...kind.nights },
    { id: "price" as const, label: kind.priceLabel, value: price, shown: fattoEuro(price, lang), ...kind.price },
  ];
  return (
    <div className="tr-lead tr-yearbill">
      <fieldset className="tr-kinds">
        <legend className="sr-only">{copy.kind}</legend>
        {copy.kinds.map((k, i) => (
          <label key={k.name}>
            <input type="radio" name="bill-kind" checked={i === at} onChange={() => { setAt(i); setMine({}); }} />
            <span>{k.name}</span>
          </label>
        ))}
      </fieldset>
      <div className="tr-printer">
        <div key={at} className="tr-bill">
          <p className="tr-bill-head">{copy.head}</p>
          <ul>
            {lines.map((l) => (
              <li key={l.name}>
                <span>{l.name}</span>
                <b><Digits value={l.euro} lang={lang} euro /></b>
                <i style={{ "--w": l.euro / most } as CSSProperties} />
              </li>
            ))}
          </ul>
          <p className="tr-bill-total" aria-live="polite">
            <span>{copy.total}</span>
            <b className="fp-title"><Digits value={lines.reduce((sum, l) => sum + l.euro, 0)} lang={lang} euro /></b>
          </p>
        </div>
      </div>
      <div className="tr-knobs">
        {knobs.map((k) => (
          <div key={k.id}>
            <label htmlFor={`bill-${k.id}`}>{k.label}</label>
            <output htmlFor={`bill-${k.id}`} className="fp-title">{k.shown}</output>
            <input id={`bill-${k.id}`} type="range" min={k.min} max={k.max} step={k.step} value={k.value} aria-valuetext={k.shown}
              style={{ "--p": `${((k.value - k.min) / (k.max - k.min)) * 100}%` } as CSSProperties}
              onChange={(e) => setMine({ ...mine, [k.id]: Number(e.target.value) })} />
          </div>
        ))}
      </div>
      <p className="tr-source">{copy.note.replace("{rates}", kind.sites.map((s) => `${s.name} ${percent(s.rate)}`).join(", "))}</p>
    </div>
  );
}
