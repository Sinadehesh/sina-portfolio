"use client";

import { useState, type CSSProperties } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { Said, whoStays } from "@/lib/fatto-trades";
import Digits from "./Digits";

/** How many of 100 have left at each stop: after 0, 3, 6 and 12 months (HFA Global Retention Report 2026). */
const LEFT = [0, 22, 34, 46];
const MONTHS = [0, 3, 6, 12];
const ALL = LEFT[3];

/** The order in which people leave, spread over the room. 37 and 100 share no factor, so every place comes up once. */
const RANK = Array.from({ length: 100 }, (_, i) => (i * 37 + 11) % 100);
/** The month in which the person with this rank walks out, along the measured curve. */
const monthOf = (rank: number) => {
  const i = LEFT.findIndex((n) => rank < n);
  return MONTHS[i - 1] + ((rank - LEFT[i - 1]) / (LEFT[i] - LEFT[i - 1])) * (MONTHS[i] - MONTHS[i - 1]);
};

const KNOBS = { joined: { min: 50, max: 1000, step: 50 }, fee: { min: 20, max: 150, step: 5 } } as const;

/**
 * Gyms: a hundred people join in January. The year goes by and almost half of them walk out.
 * It plays once by itself; after that the visitor can go back to any month.
 */
export default function WhoStays({ copy, lang }: { copy: Said<typeof whoStays>; lang: FattoLang }) {
  const [stop, setStop] = useState(3);
  const [played, setPlayed] = useState(false);
  const [v, setV] = useState({ joined: 100, fee: 45 });
  const left = LEFT[stop];
  const lost = Math.round((v.joined * ALL * v.fee * 12) / 10000) * 100;
  const shown = { joined: String(v.joined), fee: fattoEuro(v.fee, lang) };
  return (
    <div className={`tr-lead tr-stays ${played ? "is-played" : ""}`}>
      <p className="tr-left" aria-live="polite">
        <b className="fp-title" style={{ "--gone": left } as CSSProperties}><span className="sr-only">{left}</span></b>
        <span>{copy.left}</span>
      </p>
      <ul className="tr-crowd" aria-hidden="true">
        {RANK.map((rank, i) => (
          <li key={i} className={rank < ALL ? (rank < left ? "is-out" : "is-in") : ""}
            style={rank < ALL ? { "--k": rank, "--m": Number(monthOf(rank).toFixed(2)) } as CSSProperties : undefined}>
            <svg viewBox="0 0 20 46"><use href="#tr-person" /></svg>
            {rank < ALL && <svg viewBox="0 0 20 46" className="tr-walker"><use href="#tr-person" /></svg>}
          </li>
        ))}
      </ul>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <symbol id="tr-person" viewBox="0 0 20 46">
          <circle cx="10" cy="6" r="5.4" />
          <path d="M10 13.4c4.6 0 7.6 2.6 7.6 7v7.4a2 2 0 0 1-4 0V44a2.2 2.2 0 0 1-2.2 2h-2.8a2.2 2.2 0 0 1-2.2-2V27.800a2 2 0 0 1-4 0v-7.400c0-4.400 3-7 7.600-7Z" />
        </symbol>
      </svg>
      <fieldset className="tr-year-line" style={{ "--part": MONTHS[stop] / 12 } as CSSProperties}>
        <legend className="sr-only">{copy.when}</legend>
        <i />
        {copy.months.map((m, i) => (
          <label key={m} style={{ "--at": MONTHS[i] / 12 } as CSSProperties}>
            <input type="radio" name="stays-month" checked={i === stop} onChange={() => { setPlayed(true); setStop(i); }} />
            <span>{m}</span>
          </label>
        ))}
      </fieldset>
      <p className="tr-toll"><b className="fp-title"><Digits value={lost} lang={lang} euro /></b> <span>{copy.toll}</span></p>
      <div className="tr-knobs">
        {(["joined", "fee"] as const).map((id) => (
          <div key={id}>
            <label htmlFor={`stays-${id}`}>{copy.knobs[id]}</label>
            <output htmlFor={`stays-${id}`} className="fp-title">{shown[id]}</output>
            <input id={`stays-${id}`} type="range" {...KNOBS[id]} value={v[id]} aria-valuetext={shown[id]}
              style={{ "--p": `${((v[id] - KNOBS[id].min) / (KNOBS[id].max - KNOBS[id].min)) * 100}%` } as CSSProperties}
              onChange={(e) => setV({ ...v, [id]: Number(e.target.value) })} />
          </div>
        ))}
      </div>
      <p className="tr-source">{copy.note}</p>
    </div>
  );
}
