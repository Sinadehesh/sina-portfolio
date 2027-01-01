"use client";

import { useState } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { Said, yearBill } from "@/lib/fatto-trades";
import Giant from "./Giants";
import Knobs from "./Knobs";
import { ems, fit, Scene, weigh } from "./Load";

/** Whole hundreds read faster; small amounts keep their tens. */
const tidy = (n: number) => (n < 1000 ? Math.round(n / 10) * 10 : Math.round(n / 100) * 100);

/** The cases, from the lightest on top to the heaviest at the bottom: width, tilt and colours. */
const CASES = [
  { wide: 262, tilt: -2.2, fill: "var(--main)", ink: "var(--ink)" },
  { wide: 308, tilt: 1.4, fill: "#fff", ink: "var(--ink)" },
  { wide: 356, tilt: -.6, fill: "var(--mid)", ink: "#fff" },
];
const FLOOR = 386;
const PILE = 162;

/**
 * Hotels: the receptionist under the bell, on top of the suitcases of the booking sites. Every case is as
 * big as what that site takes in a year.
 */
export default function YearBill({ copy, plate, lang }: { copy: Said<typeof yearBill>; plate: string; lang: FattoLang }) {
  const [at, setAt] = useState(0);
  const [mine, setMine] = useState<{ nights?: number; price?: number }>({});
  const kind = copy.kinds[at];
  const nights = mine.nights ?? kind.nights.start;
  const price = mine.price ?? kind.price.start;
  const parts = kind.sites.reduce((sum, s) => sum + s.part, 0);
  const lines = kind.sites.map((s) => ({ name: s.name, euro: tidy((nights * s.part * 12 * price * s.rate) / parts / 100) }));
  const total = lines.reduce((sum, l) => sum + l.euro, 0);
  const most = Math.max(...lines.map((l) => l.euro));
  const sum = fattoEuro(total, lang);
  const percent = (rate: number) => `${lang === "it" ? String(rate).replace(".", ",") : rate}%`;

  const heights = lines.map((l) => 36 + 40 * (l.euro / most) ** .8);
  const squeeze = PILE / heights.reduce((a, b) => a + b, 0);
  let y = FLOOR;
  const cases = lines.map((l, i) => {
    const high = heights[i] * squeeze;
    y -= high;
    return { ...l, ...CASES[lines.length - 1 - i], high, y, euro: fattoEuro(l.euro, lang) };
  }).reverse();

  return (
    <div className="tr-lead">
      <div className="tr-sky">
        <Scene tall={392} load={weigh(total, 1500, 400000)} front={cases.map((c, i) => {
          const size = Math.min(33, c.high * .54, (c.wide - 52) / (ems(c.name) + ems(c.euro)));
          const base = c.y + c.high / 2 + size * .35;
          return (
            <g key={c.name} className="tr-case" style={{ "--k": i } as React.CSSProperties}>
              <g transform={`rotate(${c.tilt} 195 ${c.y.toFixed(1)})`}>
                <path d={`M169 ${c.y.toFixed(1)}v-9a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v9`} stroke="var(--ink)" strokeWidth="8" />
                <rect x={195 - c.wide / 2} y={c.y.toFixed(1)} width={c.wide} height={c.high.toFixed(1)} rx="14" fill={c.fill} stroke="var(--ink)" strokeWidth="8" />
                <text x={195 - c.wide / 2 + 20} y={base.toFixed(1)} fontSize={size.toFixed(1)} style={{ fill: c.ink }}>{c.name}</text>
                <text x={195 + c.wide / 2 - 20} y={base.toFixed(1)} fontSize={size.toFixed(1)} textAnchor="end" style={{ fill: c.ink }}>{c.euro}</text>
              </g>
            </g>
          );
        })}>
          <Giant id="hotel" className="tr-giant" words={{ load: (
            <>
              <text x="134" y="94" textAnchor="middle" fontSize={fit(sum, 168, 49)}>{sum}</text>
              <text x="134" y="121" textAnchor="middle" fontSize="19" style={{ fill: "#fff" }}>{plate}</text>
            </>
          ) }} />
        </Scene>
      </div>
      <div className="tr-ground">
        <p className="tr-for" aria-hidden="true">{copy.toll}</p>
        <p className="sr-only" aria-live="polite">{`${sum} ${plate.toLowerCase()} ${copy.toll}: ${cases.map((c) => `${c.name} ${c.euro}`).reverse().join(", ")}.`}</p>
        <fieldset className="tr-kinds">
          <legend className="sr-only">{copy.kind}</legend>
          {copy.kinds.map((k, i) => (
            <label key={k.name}>
              <input type="radio" name="bill-kind" checked={i === at} onChange={() => { setAt(i); setMine({}); }} />
              <span>{k.name}</span>
            </label>
          ))}
        </fieldset>
        <Knobs
          knobs={[
            { ...kind.nights, id: "nights", label: copy.nights, value: nights, shown: String(nights) },
            { ...kind.price, id: "price", label: kind.priceLabel, value: price, shown: fattoEuro(price, lang) },
          ]}
          onChange={(id, value) => setMine({ ...mine, [id]: value })}
        />
        <p className="tr-source">{copy.note.replace("{rates}", kind.sites.map((s) => `${s.name} ${percent(s.rate)}`).join(", "))}</p>
      </div>
    </div>
  );
}
