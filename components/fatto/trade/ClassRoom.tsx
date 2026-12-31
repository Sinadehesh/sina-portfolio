"use client";

import { useState } from "react";
import type { Said, classRoom } from "@/lib/fatto-trades";
import type { FattoLang } from "@/lib/fatto";
import { Arm } from "./Arm";
import Digits from "./Digits";
import { useSeen, useTimers } from "./hooks";
import { Icon } from "./icons";

/* 0 free, 1 taken, 2 just arrived. Tonight's class: 16 mats, 5 free. */
const TONIGHT = [1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1];

/** Gyms: tonight's class from above. One message to the people who saved the card, and the mats fill up. */
export default function ClassRoom({ copy, lang }: { copy: Said<typeof classRoom>; lang: FattoLang }) {
  const [mats, setMats] = useState(TONIGHT);
  const [sent, setSent] = useState<number | null>(null);
  const [coming, setComing] = useState<string[]>([]);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const { after, clear } = useTimers();
  const free = mats.filter((m) => !m).length;
  const spots = sent ?? free;
  const full = sent !== null && free === 0;

  const send = () => {
    setSent(free);
    const empty = mats.flatMap((m, i) => (m ? [] : [i]));
    empty.forEach((mat, k) => after(1100 + k * 430, () => {
      setMats((all) => all.map((m, i) => (i === mat ? 2 : m)));
      setComing((all) => [...all, copy.names[k]]);
    }));
  };
  const reset = () => { clear(); setMats(TONIGHT); setSent(null); setComing([]); };

  return (
    <div ref={ref} className="tr-class">
      <div className="tr-room">
        <p><span>{copy.name}</span><b className="fp-title"><Digits value={mats.length - free} lang={lang} />/{mats.length}</b></p>
        <ul>
          {mats.map((m, i) => (
            <li key={i}>
              <button type="button" className={`tr-mat ${["", "is-taken", "is-taken is-new"][m]}`} aria-pressed={m > 0} disabled={sent !== null}
                aria-label={`${copy.mat} ${i + 1}: ${m ? copy.taken : copy.free}`}
                onClick={() => setMats(mats.map((x, k) => (k === i ? (x ? 0 : 1) : x)))}>
                {m > 0 && <svg viewBox="0 0 92 46" aria-hidden="true"><circle cx="14" cy="23" r="9" /><path d="M33 23H54" strokeWidth="15" /><path d="M54 21L80 11M54 25L80 35M33 20L44 5M33 26L44 41" strokeWidth="8" /></svg>}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="tr-handy">
        <p className="tr-label">{copy.phone}</p>
        <div className="tr-chat" aria-live="polite">
          <p className="is-mine">{copy.message.replace("{n}", spots === 1 ? copy.one : copy.many.replace("{n}", String(spots)))}</p>
          {sent !== null && !full && <p className="tr-soft">{copy.sending}</p>}
          <p className="tr-yeses">{coming.map((n) => <span key={n}><Icon name="check" />{n}</span>)}</p>
          {full && <p className="fp-title tr-full">{copy.full}</p>}
        </div>
        <div className="tr-reply">
          {sent === null && <button type="button" className="fp-btn" onClick={send} disabled={!free}>{copy.send}</button>}
          {full && <button type="button" className="fp-link" onClick={reset}>{copy.again}</button>}
          <Arm className="tr-class-arm" gone={!seen || sent !== null} />
        </div>
      </div>
      <p className="tr-fine">{copy.note}</p>
    </div>
  );
}
