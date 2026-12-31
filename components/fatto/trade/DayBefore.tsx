"use client";

import { useState } from "react";
import type { dayBefore, Said } from "@/lib/fatto-trades";
import { useSeen, useTimers } from "./hooks";
import { Icon } from "./icons";

/** ask: no answer yet. yes: she comes. no, offer, moved: she can't, and picks another day. taken: somebody else has the place. */
type Step = "ask" | "yes" | "no" | "offer" | "moved" | "taken";

const BODY = "M137 137 219 203A19 19 0 0 0 238 206L294 179 341 238A19 19 0 0 0 371 214L315 148A19 19 0 0 0 293 142L235 166 163 107A19 19 0 0 0 137 137Z";

/** A patient on the chair, with a name. Until the answer comes, only the outline. */
function Patient({ name, className }: { name: string; className: string }) {
  return (
    <g className={`tr-patient ${className}`}>
      <path d={BODY} /><circle cx="118" cy="82" r="25" />
      <path className="tr-smile" d="M126 66h.1M136 80h.1M112 88q8 8 17 7" />
      <text x="118" y="36">{name}</text>
    </g>
  );
}

/** Dentists: the day before, one message. The visitor answers for the patient, and the chair is never empty by surprise. */
export default function DayBefore({ copy }: { copy: Said<typeof dayBefore> }) {
  const [step, setStep] = useState<Step>("ask");
  const [ref, seen] = useSeen<HTMLDivElement>();
  const { after, clear } = useTimers();
  const said = step === "ask" ? null : step === "yes" ? 0 : 1;
  const done = step === "yes" || step === "taken";
  const cannot = () => {
    setStep("no");
    after(1000, () => setStep("offer"));
    after(2300, () => setStep("moved"));
    after(3400, () => setStep("taken"));
  };
  return (
    <div ref={ref} className={`tr-service tr-before ${seen ? "" : "is-waiting"}`}>
      <div className="tr-drive">
        <p className="tr-months"><b className="fp-title">{copy.when}</b>
          <span role="status">{step === "ask" ? copy.asking : step === "yes" ? copy.coming : step === "taken" ? copy.taken : copy.free}</span>
        </p>
        <svg viewBox="40 0 420 322" className={`tr-chair is-${step}`} aria-hidden="true">
          <path className="tr-beam" d="M213 66 251 91 170 168 78 104Z" />
          <g className="tr-steel"><path strokeWidth="20" d="M236 236V300" /><path strokeWidth="20" d="M168 306H306" /><path strokeWidth="9" d="M420 306V44L330 14 262 40" /></g>
          <g className="tr-cushion"><path strokeWidth="38" d="M116 136 216 226H304L372 262" /><path strokeWidth="27" d="M81 97 90 105" /></g>
          <path className="tr-lampshade" d="M226 30 272 58 254 88 208 60Z" />
          <Patient name="Giulia" className="tr-giulia" />
          <Patient name="Chen" className="tr-chen" />
          <path className="tr-armrest" d="M206 182H270" />
        </svg>
        <button type="button" className="fp-link" hidden={!done} onClick={() => { clear(); setStep("ask"); }}>{copy.again}</button>
      </div>
      <div className="tr-handy">
        <p className="tr-label">{copy.phone}</p>
        <div className="tr-chat" aria-live="polite">
          <p>{copy.message}</p>
          {said !== null && <p className="is-mine">{said ? copy.no : copy.yes}</p>}
          {(step === "offer" || step === "moved" || step === "taken") && <p>{copy.offer}</p>}
          {(step === "moved" || step === "taken") && <p className="is-mine">{copy.agreed}</p>}
        </div>
        <div className="tr-reply">
          {step === "ask" && (
            <div className="tr-two">
              <button type="button" className="fp-btn" onClick={() => setStep("yes")}>{copy.yes}</button>
              <button type="button" className="fp-btn" onClick={cannot}>{copy.no}</button>
            </div>
          )}
          {(step === "yes" || step === "moved" || step === "taken") && (
            <p className="tr-slot"><Icon name="calendar" /><span><b>{copy.slots[said ?? 0]}</b> Giulia</span></p>
          )}
        </div>
      </div>
      <p className="tr-fine">{done ? <strong className="fp-title">{copy.done[said ?? 0]}</strong> : copy.note}</p>
    </div>
  );
}
