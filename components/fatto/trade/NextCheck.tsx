"use client";

import { useState } from "react";
import type { FattoLang } from "@/lib/fatto";
import type { nextCheck, Said } from "@/lib/fatto-trades";
import { useTween } from "./hooks";
import { Icon } from "./icons";
import Nudge from "./Nudge";

const BODY = "M137 137 219 203A19 19 0 0 0 238 206L294 179 341 238A19 19 0 0 0 371 214L315 148A19 19 0 0 0 293 142L235 166 163 107A19 19 0 0 0 137 137Z";

/** The month `ahead` of the visitor's own, with a capital letter. */
const month = (ahead: number, lang: FattoLang) => {
  const now = new Date();
  const name = new Date(now.getFullYear(), now.getMonth() + ahead, 1).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { month: "long" });
  return name[0].toUpperCase() + name.slice(1);
};

/**
 * Dentists: on the way out the visitor chooses, as the patient, when to come back. The months turn over on the wall, the
 * chair stays empty, and when the day comes the patient's own phone says so. Nobody at the practice writes anything.
 */
export default function NextCheck({ copy, lang }: { copy: Said<typeof nextCheck>; lang: FattoLang }) {
  const [goal, setGoal] = useState({ months: 0, ms: 1 });
  const [back, setBack] = useState(false);
  const gone = Math.round(useTween(goal.months, goal.ms));
  const step = back ? "back" : goal.months === 0 ? "ask" : gone === goal.months ? "due" : "away";
  const says = { ask: copy.now, away: copy.away, due: copy.due, back: copy.back };
  return (
    <div className={`tr-service tr-check is-${step}`}>
      <div className="tr-drive">
        <p className="tr-wall"><b key={gone} className="fp-title">{gone === 0 || step === "ask" ? copy.today : month(gone, lang)}</b></p>
        <p role="status" className="tr-says">{says[step]}</p>
        <svg viewBox="40 0 420 322" className="tr-chair" aria-hidden="true">
          <path className="tr-beam" d="M213 66 251 91 170 168 78 104Z" />
          <g className="tr-steel"><path strokeWidth="20" d="M236 236V300" /><path strokeWidth="20" d="M168 306H306" /><path strokeWidth="9" d="M420 306V44L330 14 262 40" /></g>
          <g className="tr-cushion"><path strokeWidth="38" d="M116 136 216 226H304L372 262" /><path strokeWidth="27" d="M81 97 90 105" /></g>
          <path className="tr-lampshade" d="M226 30 272 58 254 88 208 60Z" />
          <g className="tr-empty"><path d={BODY} /><circle cx="118" cy="82" r="25" /></g>
          <g className="tr-patient">
            <path d={BODY} /><circle cx="118" cy="82" r="25" />
            <path className="tr-smile" d="M126 66h.1M136 80h.1M112 88q8 8 17 7" />
            <text x="118" y="36">Giulia</text>
          </g>
          <path className="tr-armrest" d="M206 182H270" />
        </svg>
      </div>
      <div className="tr-handy">
        <p className="tr-label">{copy.phone}</p>
        <div className="tr-chat" aria-live="polite">
          {step === "ask" && <p className="tr-page-ask fp-title">{copy.ask}</p>}
          {step === "away" && <p className="tr-slot"><Icon name="calendar" /><span><b>{copy.saved}, {month(goal.months, lang)}</b> {copy.place}</span></p>}
          {(step === "due" || step === "back") && <Nudge bell={copy.bell} title={copy.title} from={copy.from} />}
          {step === "back" && <p className="is-mine">{copy.message}</p>}
        </div>
        <div className="tr-reply">
          {step === "ask" && (
            <div className="tr-two">
              {copy.choices.map((c) => <button key={c.months} type="button" className="fp-btn" onClick={() => setGoal({ months: c.months, ms: 1100 + c.months * 130 })}>{c.name}</button>)}
            </div>
          )}
          {step === "due" && <button type="button" className="fp-btn" onClick={() => setBack(true)}>{copy.write}</button>}
          {step === "back" && <p className="tr-slot"><Icon name="calendar" /><span><b>{copy.slot}</b> Giulia</span></p>}
        </div>
      </div>
      <p className="tr-fine">{back ? <strong className="fp-title">{copy.done}</strong> : copy.note}</p>
      {back && <button type="button" className="fp-link tr-again" onClick={() => { setBack(false); setGoal({ months: 0, ms: 1 }); }}>{copy.again}</button>}
    </div>
  );
}
