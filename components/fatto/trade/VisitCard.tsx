"use client";

import { useState } from "react";
import type { Said, visitCard } from "@/lib/fatto-trades";
import { Arm } from "./Arm";
import { Lifter } from "./Giants";
import { useSeen } from "./hooks";
import { Icon } from "./icons";

/** The example gym's card (venue-kit, clients/esempio-palestra): 20 visits. Giulia has three to go. */
const GOAL = 20;
const START = 17;

/** Plates go on left and right in turn, the big ones next to the lifter. */
const PLATES = Array.from({ length: GOAL }, (_, i) => {
  const out = Math.floor(i / 2);
  return { x: 320 + (i % 2 ? 1 : -1) * (104 + out * 21), tall: 172 - Math.floor(out / 2) * 18 };
});

/** Gyms: every scan of the sign at the door is a visit, and a plate on the bar. When the bar is full, up it goes. */
export default function VisitCard({ copy }: { copy: Said<typeof visitCard> }) {
  const [visits, setVisits] = useState(START);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const left = GOAL - visits;
  const full = left === 0;
  const fresh = visits > START;
  return (
    <div ref={ref} className={`tr-service tr-member ${full ? "is-full" : ""}`}>
      <div className="tr-drive">
        <p className="tr-months"><b className="fp-title">{visits}</b> {copy.of.replace("{n}", String(GOAL))}</p>
        <svg className="gi tr-barbell" viewBox="0 0 640 322" aria-hidden="true">
          <g className="tr-rise">
            <path d="M16 154H624" stroke="var(--o)" strokeWidth="21" />
            <path d="M16 154H624" stroke="#fff" strokeWidth="6" />
            <g transform="translate(190 20)"><Lifter free={full} /></g>
            {PLATES.map(({ x, tall }, i) => (
              <g key={i} transform={`translate(${x} 154)`}>
                <rect className="tr-hook" x="-7" y={-tall / 2} width="14" height={tall} rx="6" />
                <rect className={i < visits ? "tr-disc is-on" : "tr-disc"} x="-8" y={-tall / 2 - 1} width="16" height={tall + 2} rx="7" />
              </g>
            ))}
          </g>
          <path className="k w" d="M196 296H444a10 10 0 0 1 10 10v12H186v-12a10 10 0 0 1 10-10Z" />
        </svg>
      </div>
      <div className="tr-handy">
        <p className="tr-label">{copy.phone}</p>
        <div className="tr-chat" aria-live="polite">
          {full
            ? <><p className="fp-title tr-won">{copy.full}</p><p className="tr-gift"><b>{copy.gift}</b></p></>
            : <>{fresh && <p key={visits} className="tr-tick"><Icon name="check" />{copy.counted}</p>}<p className="tr-soft">{left === 1 ? copy.one : copy.more.replace("{n}", String(left))}</p></>}
        </div>
        <div className="tr-reply">
          {full
            ? <button type="button" className="fp-link" onClick={() => setVisits(START)}>{copy.again}</button>
            : (
              <button type="button" className="tr-door" onClick={() => setVisits(visits + 1)}>
                <span>{copy.sign}</span><Icon name="scan" /><b className="fp-title">{copy.scan}</b>
              </button>
            )}
          <Arm className="tr-door-arm" gone={!seen || fresh} />
        </div>
      </div>
      <p className="tr-fine">{copy.note}</p>
    </div>
  );
}
