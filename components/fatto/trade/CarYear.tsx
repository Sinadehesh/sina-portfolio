"use client";

import { useState } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { carYear, Said } from "@/lib/fatto-trades";
import { Mechanic } from "./Giants";
import Knobs from "./Knobs";
import { fit, Scene, weigh } from "./Load";

/**
 * Garages: the mechanic in the pit, under a car that weighs what a year of lost customers costs.
 * The names of the customers who don't come back are on the floor around them.
 */
export default function CarYear({ copy, plate, lang }: { copy: Said<typeof carYear>; plate: string; lang: FattoLang }) {
  const [v, setV] = useState({ gone: 20, each: 800 });
  const total = v.gone * v.each;
  const sum = fattoEuro(total, lang);
  const each = `−${fattoEuro(v.each, lang)}`;
  return (
    <div className="tr-lead">
      <div className="tr-sky">
        <Scene tall={418} load={weigh(total, 1000, 120000)}
          back={
            <>
              <path d="M-900 264H102V374H288V264H1300V900H-900Z" fill="var(--mid)" stroke="var(--ink)" strokeWidth="8" />
              {copy.names.map((name, i) => (
                <g key={name} transform={`translate(${i % 2 ? 342 : 48} ${i < 2 ? 300 : 353})`}>
                  <text textAnchor="middle" fontSize="25" style={{ fill: "#fff" }}>{name}</text>
                  <text y="23" textAnchor="middle" fontSize={fit(each, 84, 21)} style={{ fill: "var(--pale)" }}>{each}</text>
                </g>
              ))}
              <text x="195" y="407" textAnchor="middle" fontSize="22" style={{ fill: "#fff" }}>{copy.more.replace("{n}", String(v.gone - copy.names.length))}</text>
            </>
          }
          front={
            <g className="tr-drop-in">
              <g transform="translate(24 0) scale(.95)">
                <path fill="var(--ink)" d="M38 206h60v56a12 12 0 0 1-12 12H50a12 12 0 0 1-12-12ZM262 206h60v56a12 12 0 0 1-12 12h-36a12 12 0 0 1-12-12Z" />
                <g className="tr-chassis" stroke="var(--ink)" strokeWidth="8" fill="var(--main)">
                  <path d="M44 112H14c-9 0-15-5-15-13s6-13 15-13h34ZM316 112h30c9 0 15-5 15-13s-6-13-15-13h-34Z" />
                  <path d="M24 138 52 36c5-16 16-24 32-24h192c16 0 27 8 32 24l28 102Z" />
                  <path d="M50 122 70 46c2-7 8-12 16-12h188c8 0 14 5 16 12l20 76Z" fill="#fff" />
                  <path d="M14 232v-62c0-20 12-32 30-36l20-4h232l20 4c18 4 30 16 30 36v62c0 10-6 16-16 16H30c-10 0-16-6-16-16Z" />
                  <rect x="40" y="154" width="52" height="42" rx="16" fill="var(--yes)" />
                  <rect x="268" y="154" width="52" height="42" rx="16" fill="var(--yes)" />
                  <path fill="var(--ink)" stroke="none" d="M124 160h112a11 11 0 0 1 0 22H124a11 11 0 0 1 0-22Z" />
                  <rect x="112" y="196" width="136" height="36" rx="7" fill="#fff" />
                  <text x="180" y="101" stroke="none" textAnchor="middle" fontSize={fit(sum, 204, 62)}>{sum}</text>
                  <text x="180" y="222" stroke="none" textAnchor="middle" fontSize="22">{plate}</text>
                </g>
              </g>
            </g>
          }>
          <svg className="gi gi-garage tr-giant" viewBox="0 0 260 230"><Mechanic /></svg>
        </Scene>
      </div>
      <div className="tr-ground">
        <p className="tr-for" aria-hidden="true">{copy.toll}</p>
        <p className="sr-only" aria-live="polite">{`${sum} ${plate.toLowerCase()} ${copy.toll}.`}</p>
        <Knobs
          knobs={[
            { id: "gone", label: copy.knobs.gone, value: v.gone, shown: String(v.gone), min: 5, max: 60, step: 5 },
            { id: "each", label: copy.knobs.each, value: v.each, shown: fattoEuro(v.each, lang), min: 200, max: 2000, step: 50 },
          ]}
          onChange={(id, value) => setV({ ...v, [id]: value })}
        />
        <p className="tr-source">{copy.note}</p>
      </div>
    </div>
  );
}
