"use client";

import { useState, type CSSProperties } from "react";
import type { Said, serviceRoad } from "@/lib/fatto-trades";
import { useTween } from "./hooks";
import { Icon } from "./icons";
import Nudge from "./Nudge";

const END = 24;
const MILES = [0, 6, 12, 18, END];

/** Garages: two years on the road. One tap, or a drag, and the car reaches the inspection; then the customer's own calendar says so. */
export default function ServiceRoad({ copy }: { copy: Said<typeof serviceRoad> }) {
  const [goal, setGoal] = useState({ month: 6, ms: 1 });
  const [booked, setBooked] = useState(false);
  const at = useTween(goal.month, goal.ms);
  const shown = Math.round(at);
  const due = shown >= END;
  const go = (month: number, ms: number) => { setGoal({ month, ms }); if (month < END) setBooked(false); };
  return (
    <div className={`tr-service ${due ? "is-due" : ""}`}>
      <div className="tr-drive">
        <p className="tr-months"><b className="fp-title">{shown} {shown === 1 ? copy.one : copy.many}</b> {copy.since}</p>
        <div className="tr-lane" style={{ "--m": at / END } as CSSProperties}>
          <p className="tr-due-sign">{copy.sign}</p>
          <input type="range" min={0} max={END} step={1} value={goal.month} aria-label={copy.slider}
            aria-valuetext={`${goal.month} ${goal.month === 1 ? copy.one : copy.many}`} onChange={(e) => go(Number(e.target.value), 140)} />
          <svg viewBox="0 0 132 70" aria-hidden="true">
            <path className="tr-ride-body" d="M9 50V39c0-7 4-11 11-12l15-2 13-14c3-3 7-5 11-5h25c6 0 10 2 13 7l10 13 11 2c8 1 12 6 12 13v9c0 4-2 6-6 6H15c-4 0-6-2-6-6Z" />
            <path className="tr-ride-glass" d="M45 25l8-9c2-2 4-3 7-3h7v12ZM73 13h9c4 0 6 1 8 4l6 8H73ZM120 34h6.500v6h-7.500z" />
            <circle cx="36" cy="55" r="11" /><circle cx="101" cy="55" r="11" />
          </svg>
        </div>
        <ul aria-hidden="true">{MILES.map((m) => <li key={m} style={{ "--at": m / END } as CSSProperties}>{m}</li>)}</ul>
        {due
          ? <button type="button" className="fp-link" onClick={() => go(0, 500)}>{copy.again}</button>
          : <button type="button" className="fp-btn" onClick={() => go(END, 2600)}>{copy.go}</button>}
      </div>
      <div className="tr-handy">
        <p className="tr-label">{copy.phone}</p>
        <div className="tr-chat" aria-live="polite">
          {due
            ? <Nudge bell={copy.bell} title={copy.title} from={copy.from} />
            : <><p className="tr-slot"><Icon name="calendar" /><span><b>{copy.saved}</b> {copy.place}</span></p><p className="tr-soft">{copy.wait}</p></>}
          {booked && <p className="is-mine">{copy.message}</p>}
        </div>
        <div className="tr-reply">
          {due && !booked && <button type="button" className="fp-btn" onClick={() => setBooked(true)}>{copy.write}</button>}
          {booked && <p className="tr-slot"><Icon name="calendar" /><span><b>{copy.booked}</b> {copy.who}</span></p>}
        </div>
      </div>
      <p className="tr-fine">{booked ? <strong className="fp-title">{copy.done}</strong> : copy.note}</p>
    </div>
  );
}
