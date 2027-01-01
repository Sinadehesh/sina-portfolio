"use client";

import { useState } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { carYear, Said } from "@/lib/fatto-trades";
import { BigCar, Mechanic } from "./Giants";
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
                <BigCar>
                  <text x="180" y="101" stroke="none" textAnchor="middle" fontSize={fit(sum, 204, 62)}>{sum}</text>
                  <text x="180" y="222" stroke="none" textAnchor="middle" fontSize="22">{plate}</text>
                </BigCar>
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
