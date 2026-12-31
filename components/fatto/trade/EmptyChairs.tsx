"use client";

import { useState, type CSSProperties } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { emptyChairs, Said } from "@/lib/fatto-trades";
import Digits from "./Digits";
import Knobs from "./Knobs";

const WEEKS = 44;
/** The places that empty first, one a day before a second one: row * 5 + day. */
const ORDER = [15, 36, 7, 28, 44, 40, 11, 32, 3, 24, 5, 26, 47, 18, 34, 30, 1, 22, 38, 14];

/**
 * Dentists: a week in the appointment book. Every missed appointment falls off the page and leaves
 * its price behind; the year's total is underneath.
 */
export default function EmptyChairs({ copy, lang }: { copy: Said<typeof emptyChairs>; lang: FattoLang }) {
  const [v, setV] = useState({ missed: 5, worth: 80 });
  const [touched, setTouched] = useState(false);
  return (
    <div className={`tr-lead tr-diary ${touched ? "is-touched" : ""}`}>
      <div className="tr-diary-page" aria-hidden="true">
        <p>{copy.days.map((day) => <span key={day}>{day}</span>)}</p>
        <ul>
          {copy.names.map((name, i) => {
            const turn = ORDER.indexOf(i);
            const empty = turn >= 0 && turn < v.missed;
            return (
              <li key={name} className={empty ? "is-empty" : ""} style={{ "--i": i, "--k": turn } as CSSProperties}>
                <b>−&#8202;{fattoEuro(v.worth, lang)}</b>
                <span>{name}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="tr-toll" aria-live="polite">
        <b className="fp-title"><Digits value={v.missed * v.worth * WEEKS} lang={lang} euro /></b> <span>{copy.toll}</span>
      </p>
      <Knobs
        knobs={[
          { id: "missed", label: copy.knobs.missed, value: v.missed, shown: String(v.missed), min: 1, max: ORDER.length, step: 1 },
          { id: "worth", label: copy.knobs.worth, value: v.worth, shown: fattoEuro(v.worth, lang), min: 30, max: 300, step: 10 },
        ]}
        onChange={(id, value) => { setTouched(true); setV({ ...v, [id]: value }); }}
      />
      <p className="tr-source">{copy.note}</p>
    </div>
  );
}
