"use client";

import { useState, type CSSProperties } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { carYear, Said } from "@/lib/fatto-trades";
import Digits from "./Digits";
import Knobs from "./Knobs";

/** The queue behind the first car grows by one at each of these numbers of customers. */
const QUEUE = [10, 15, 20, 30, 45, 60];

const Car = () => (
  <>
    <path className="tr-c-dark" d="M44 176h54v50a12 12 0 0 1-12 12H56a12 12 0 0 1-12-12ZM262 176h54v50a12 12 0 0 1-12 12h-30a12 12 0 0 1-12-12Z" />
    <path className="tr-c-body" d="M86 100H58c-9 0-15-5-15-13s6-13 15-13h34ZM274 100h28c9 0 15-5 15-13s-6-13-15-13h-34Z" />
    <path className="tr-c-body" d="M78 122 106 44c5-14 15-21 29-21h90c14 0 24 7 29 21l28 78Z" />
    <path className="tr-c-glass" d="M101 112 121 55c2-7 7-11 14-11h90c7 0 12 4 14 11l20 57Z" />
    <path className="tr-c-body" d="M28 206v-56c0-16 9-27 24-30l28-8h200l28 8c15 3 24 14 24 30v56c0 7-5 12-12 12H40c-7 0-12-5-12-12Z" />
    <circle className="tr-c-lamp" cx="72" cy="158" r="20" /><circle className="tr-c-lamp" cx="288" cy="158" r="20" />
    <path className="tr-c-dark" d="M124 141h112a11 11 0 0 1 0 22H124a11 11 0 0 1 0-22Z" />
  </>
);

/**
 * Garages: a car with what it spends in a year written on it. The queue behind it is as long as the
 * number of customers who don't come back; the total is underneath.
 */
export default function CarYear({ copy, lang }: { copy: Said<typeof carYear>; lang: FattoLang }) {
  const [v, setV] = useState({ gone: 20, each: 800 });
  const service = Math.round((v.each * 0.75) / 10) * 10;
  return (
    <div className="tr-lead tr-queue">
      <div className="tr-car">
        <div className="tr-front">
          <svg viewBox="0 -84 360 330" aria-hidden="true">
            <path className="tr-c-road" d="M8 240H352" />
            {QUEUE.map((_, k) => QUEUE.length - k).map((k) => {
              const size = 0.86 ** k;
              return (
                <g key={k} className={`tr-c-next ${v.gone >= QUEUE[k - 1] ? "" : "is-off"}`} style={{ "--k": k } as CSSProperties}>
                  <g transform={`translate(${180 * (1 - size)} ${136 * (size - 1)}) scale(${size})`}><Car /></g>
                </g>
              );
            })}
            <Car />
            <rect className="tr-c-glass" x="118" y="180" width="124" height="31" rx="7" />
            <path className="tr-c-band" d="M121 183h12v25h-12zM227 183h12v25h-12z" />
          </svg>
          <b className="tr-price-tag"><Digits value={v.each} lang={lang} euro /></b>
          <b className="tr-plate">{copy.plate}</b>
        </div>
        <ul>
          <li><span>{copy.service}</span> <b><Digits value={service} lang={lang} euro /></b></li>
          <li><span>{copy.tyres}</span> <b><Digits value={v.each - service} lang={lang} euro /></b></li>
        </ul>
      </div>
      <p className="tr-toll" aria-live="polite">
        <b className="fp-title"><Digits value={v.gone * v.each} lang={lang} euro /></b> <span>{copy.toll}</span>
      </p>
      <Knobs
        knobs={[
          { id: "gone", label: copy.knobs.gone, value: v.gone, shown: String(v.gone), min: 5, max: 60, step: 5 },
          { id: "each", label: copy.knobs.each, value: v.each, shown: fattoEuro(v.each, lang), min: 200, max: 2000, step: 50 },
        ]}
        onChange={(id, value) => setV({ ...v, [id]: value })}
      />
      <p className="tr-source">{copy.note}</p>
    </div>
  );
}
