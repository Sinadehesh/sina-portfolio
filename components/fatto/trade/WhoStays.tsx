"use client";

import { useState } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { Said, whoStays } from "@/lib/fatto-trades";
import { Lifter } from "./Giants";
import Knobs from "./Knobs";
import { fit, Scene, weigh } from "./Load";

/** 46 out of 100 new members are gone after 12 months (HFA Global Retention Report 2026). */
const GONE = 46;

/** An iron weight with the name of somebody who left, and the year of fees that went with them. */
function Iron({ x, y, turn, name, fee }: { x: number; y: number; turn: number; name: string; fee: string }) {
  return (
    <g transform={`translate(${x} ${y.toFixed(1)}) rotate(${turn})`}>
      <rect x="-13" y="-14" width="26" height="34" rx="11" stroke="var(--ink)" strokeWidth="9" />
      <path d="M-33 16H33L46 84H-46Z" fill="var(--ink)" stroke="var(--ink)" strokeWidth="9" />
      <text x="0" y="49" textAnchor="middle" fontSize={name.length > 5 ? 22 : 25} style={{ fill: "#fff" }}>{name}</text>
      <text x="0" y="75" textAnchor="middle" fontSize={fit(fee, 74, 22)} style={{ fill: "var(--pale)" }}>{fee}</text>
    </g>
  );
}

/** Gyms: a lifter under a bar that bends with the members who leave. The year's fees lie on top. */
export default function WhoStays({ copy, plate, lang }: { copy: Said<typeof whoStays>; plate: string; lang: FattoLang }) {
  const [v, setV] = useState({ joined: 100, fee: 45 });
  const total = Math.round((v.joined * GONE * v.fee * 12) / 10000) * 100;
  const sum = fattoEuro(total, lang);
  const load = weigh(total, 4000, 300000);
  /* The bar hangs from the head at y = 127; the ends drop as the weight grows. */
  const drop = 34 + load * 36;
  const at = (x: number, rise = 0) => 127 - rise + drop * ((x - 195) / 211) ** 2;
  const curve = (from: number, to: number, rise = 0) => {
    const middle = at(from, rise) + (drop * 2 * (from - 195) * (to - from)) / (2 * 211 * 211);
    return `M${from} ${at(from, rise).toFixed(1)}Q${(from + to) / 2} ${middle.toFixed(1)} ${to} ${at(to, rise).toFixed(1)}`;
  };
  const fee = `−${fattoEuro(v.fee * 12, lang)}`;
  return (
    <div className="tr-lead">
      <div className="tr-sky">
        <Scene tall={392} load={load} front={
          <>
            <path d="M-900 384H1300V900H-900Z" fill="var(--ink)" />
            <g className="tr-drop-in">
              <path d={curve(-260, 650)} stroke="var(--ink)" strokeWidth="30" />
              <path d={curve(-260, 650)} stroke="#fff" strokeWidth="10" />
              {copy.names.map((name, i) => {
                const x = i % 2 ? 342 : 48;
                return <Iron key={name} x={x} y={at(x) + 10 + (i < 2 ? 0 : 103)} turn={[5, -5, -4, 4][i]} name={name} fee={fee} />;
              })}
              <path id="bar-line" d={curve(-10, 400, 25)} />
              <text fontSize={fit(sum, 352, 104)} style={{ fill: "var(--btn)" }}><textPath href="#bar-line" startOffset="50%" textAnchor="middle">{sum}</textPath></text>
            </g>
          </>
        }>
          <svg className="gi gi-gym tr-giant" viewBox="0 0 260 230">
            <Lifter><text x="130" y="187" textAnchor="middle" fontSize="27" style={{ fill: "#fff" }}>{plate}</text></Lifter>
          </svg>
        </Scene>
      </div>
      <div className="tr-ground">
        <p className="tr-for" aria-hidden="true">{copy.toll}</p>
        <p className="sr-only" aria-live="polite">{`${sum} ${plate.toLowerCase()} ${copy.toll}`}</p>
        <Knobs
          knobs={[
            { id: "joined", label: copy.knobs.joined, value: v.joined, shown: String(v.joined), min: 50, max: 1000, step: 50 },
            { id: "fee", label: copy.knobs.fee, value: v.fee, shown: fattoEuro(v.fee, lang), min: 20, max: 150, step: 5 },
          ]}
          onChange={(id, value) => setV({ ...v, [id]: value })}
        />
        <p className="tr-source">{copy.note}</p>
      </div>
    </div>
  );
}
