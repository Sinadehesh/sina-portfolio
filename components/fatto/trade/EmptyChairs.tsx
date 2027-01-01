"use client";

import { useState, type ReactNode } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { emptyChairs, Said } from "@/lib/fatto-trades";
import Giant from "./Giants";
import Knobs from "./Knobs";
import { fit, Scene, weigh } from "./Load";

const WEEKS = 44;
/** A week has about fifty appointments, and ten people stand for them. These places empty first. */
const ORDER = [8, 3, 5, 1];

const HAIR: ReactNode[] = [
  <path key="0" d="M6 34a26 26 0 0 1 52 0c-16-9-36-9-52 0Z" fill="var(--ink)" />,
  <path key="1" d="M6 40V34a26 26 0 0 1 52 0c-20 0-34-6-38-14-2 8-8 14-14 20Z" fill="var(--mid)" />,
  <path key="2" d="M20 10c0-12 24-12 24 0M6 32a26 26 0 0 1 52 0c-16-11-36-11-52 0Z" fill="var(--ink)" />,
  <path key="3" d="M18 50c6-6 12-4 14 0 2-4 8-6 14 0-4 6-12 6-14 2-2 4-10 4-14-2Z" fill="var(--ink)" />,
];
const LOOKS = [0, 3, 1, 2, 0, 1, 2, 0, 3, 1];

/** Dentists: the dentist under the tooth, and below them the ten who booked. One chair stays empty. */
export default function EmptyChairs({ copy, plate, lang }: { copy: Said<typeof emptyChairs>; plate: string; lang: FattoLang }) {
  const [v, setV] = useState({ missed: 5, worth: 80 });
  const total = v.missed * v.worth * WEEKS;
  const sum = fattoEuro(total, lang);
  const each = `−${fattoEuro(v.worth, lang)}`;
  const empty = ORDER.slice(0, Math.max(1, Math.round(v.missed / 5)));
  return (
    <div className="tr-lead">
      <div className="tr-sky">
        <Scene tall={460} load={weigh(total, 1320, 264000)} front={
          <>
            <path d="M-900 252H1300V900H-900Z" fill="var(--pale)" stroke="var(--ink)" strokeWidth="8" />
            {copy.names.map((name, i) => {
              const gone = empty.includes(i);
              return (
                <g key={name} transform={`translate(${8 + (i % 5) * 77.5} ${i < 5 ? 268 : 359})`} className={gone ? "tr-seat is-empty" : "tr-seat"}>
                  <path className="tr-hole" d="M6 66V34a26 26 0 0 1 52 0v32" stroke="var(--ink)" strokeWidth="5" strokeDasharray="2 10" />
                  <text className="tr-hole" x="32" y="53" textAnchor="middle" fontSize={fit(each, 46, 22)}>{each}</text>
                  <g className="tr-sitter">
                    <path d="M6 66V34a26 26 0 0 1 52 0v32Z" fill="#fff" stroke="var(--ink)" strokeWidth="6" />
                    {HAIR[LOOKS[i]]}
                    <circle cx="24" cy="42" r="3.6" fill="var(--ink)" /><circle cx="41" cy="42" r="3.6" fill="var(--ink)" />
                  </g>
                  <path d="M0 69H64" stroke="var(--ink)" strokeWidth="7" />
                  <text className="tr-who" x="32" y="87" textAnchor="middle" fontSize="13.5">{name}</text>
                </g>
              );
            })}
          </>
        }>
          <Giant id="dentist" className="tr-giant" words={{
            load: <text x="130" y="75" textAnchor="middle" fontSize={fit(sum, 196, 58)}>{sum}</text>,
            who: <text x="130" y="148" textAnchor="middle" fontSize="21" style={{ fill: "#fff" }}>{plate}</text>,
          }} />
        </Scene>
      </div>
      <div className="tr-ground">
        <p className="tr-for" aria-hidden="true">{copy.toll}</p>
        <p className="sr-only" aria-live="polite">{`${sum} ${plate.toLowerCase()} ${copy.toll}.`}</p>
        <Knobs
          knobs={[
            { id: "missed", label: copy.knobs.missed, value: v.missed, shown: String(v.missed), min: 1, max: 20, step: 1 },
            { id: "worth", label: copy.knobs.worth, value: v.worth, shown: fattoEuro(v.worth, lang), min: 30, max: 300, step: 10 },
          ]}
          onChange={(id, value) => setV({ ...v, [id]: value })}
        />
        <p className="tr-source">{copy.note}</p>
      </div>
    </div>
  );
}
