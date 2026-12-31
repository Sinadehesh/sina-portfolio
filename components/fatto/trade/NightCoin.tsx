"use client";

import { useState, type CSSProperties } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { Said, nightCoin } from "@/lib/fatto-trades";
import { Arm } from "./Arm";
import Digits from "./Digits";
import { useSeen, useTween } from "./hooks";

const R = 170, CX = 185, CY = 215, AIM = 52;
const at = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(CX + r * Math.cos(a)).toFixed(1)} ${(CY + r * Math.sin(a)).toFixed(1)}`;
};
const wedge = (from: number, to: number, r: number) => `M${CX} ${CY}L${at(from, r)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${at(to, r)}Z`;

const FIELDS = {
  rate: { min: 40, max: 300, step: 5, start: 120 },
  commission: { min: 5, max: 30, step: 1, start: 18 },
  nights: { min: 5, max: 200, step: 5, start: 60 },
} as const;
type Field = keyof typeof FIELDS;

/** Hotels: one night is a coin. The booking site's commission is the slice that comes off it. */
export default function NightCoin({ copy, lang }: { copy: Said<typeof nightCoin>; lang: FattoLang }) {
  const [v, setV] = useState<Record<Field, number>>({ rate: 120, commission: 18, nights: 60 });
  const [touched, setTouched] = useState(false);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const cut = useTween(seen ? v.commission : 0, touched ? 160 : 1100);
  const half = (cut / 100) * 180;
  const portal = Math.round((v.rate * v.commission) / 100);
  const shown = (f: Field) => (f === "rate" ? fattoEuro(v.rate, lang) : f === "commission" ? `${v.commission}%` : String(v.nights));
  const push = Math.min(1, cut / 5) * 24;
  const [dx, dy] = [Math.sin((AIM * Math.PI) / 180) * push, -Math.cos((AIM * Math.PI) / 180) * push];
  return (
    <div ref={ref} className="tr-night">
      <div className="tr-knobs">
        {(Object.keys(FIELDS) as Field[]).map((f) => {
          const { min, max, step } = FIELDS[f];
          return (
            <div key={f}>
              <label htmlFor={`night-${f}`}>{copy.fields[f]}</label>
              <output htmlFor={`night-${f}`} className="fp-title">{shown(f)}</output>
              <input id={`night-${f}`} type="range" min={min} max={max} step={step} value={v[f]} aria-valuetext={shown(f)}
                style={{ "--p": `${((v[f] - min) / (max - min)) * 100}%` } as CSSProperties}
                onChange={(e) => { setTouched(true); setV({ ...v, [f]: Number(e.target.value) }); }} />
              {f === "commission" && <Arm className="tr-night-arm" gone={!seen || touched} />}
            </div>
          );
        })}
      </div>
      <div className="tr-coin">
        <svg viewBox="0 0 470 395" aria-hidden="true">
          <g className="tr-coin-mine">
            <path d={wedge(AIM + half, AIM + 360 - half - 0.01, R)} />
            <path d={wedge(AIM + half, AIM + 360 - half - 0.01, R - 24)} className="tr-coin-rim" />
          </g>
          {cut > 0.2 && <path d={wedge(AIM - half, AIM + half, R)} transform={`translate(${dx.toFixed(1)} ${dy.toFixed(1)})`} className="tr-coin-slice" />}
          <text x="176" y="300" className="tr-coin-big">{fattoEuro(v.rate - portal, lang)}</text>
          <text x="176" y="338" className="tr-coin-word">{copy.you}</text>
          <g className={seen ? "tr-coin-tag is-on" : "tr-coin-tag"}>
            <text x="352" y="62" className="tr-coin-mid">{fattoEuro(portal, lang)}</text>
            <text x="352" y="92" className="tr-coin-word">{copy.portal}</text>
          </g>
        </svg>
      </div>
      <p className="tr-year" aria-live="polite">{copy.year} <strong className="fp-title"><Digits value={Math.round((v.rate * v.commission * v.nights * 12) / 100)} lang={lang} euro /></strong></p>
      <p className="tr-fine">{copy.note}</p>
    </div>
  );
}
