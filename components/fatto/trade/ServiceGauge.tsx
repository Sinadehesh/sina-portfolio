"use client";

import { useState, type CSSProperties } from "react";
import type { Said, serviceGauge } from "@/lib/fatto-trades";
import { Arm } from "./Arm";
import { useDrag, useSeen } from "./hooks";
import { Icon, IconIn } from "./icons";

const MAX = 24;
const polar = (month: number, r: number) => {
  const a = Math.PI + (month / MAX) * Math.PI;
  return [240 + r * Math.cos(a), 250 + r * Math.sin(a)].map((n) => Number(n.toFixed(1)));
};
const arc = (from: number, to: number, r: number) => `M${polar(from, r).join(" ")}A${r} ${r} 0 0 1 ${polar(to, r).join(" ")}`;

/** Garages: drag the needle through two years. When the inspection is due, the message goes out by itself. */
export default function ServiceGauge({ copy }: { copy: Said<typeof serviceGauge> }) {
  const [months, setMonths] = useState(6);
  const [held, setHeld] = useState(false);
  const [touched, setTouched] = useState(false);
  const [booked, setBooked] = useState(false);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const set = (m: number) => { setTouched(true); setMonths(m); if (m < MAX - 0.5) setBooked(false); };
  const drag = useDrag((part) => set(part * MAX), 0.08);
  const shown = Math.round(months);
  const due = shown >= MAX;
  return (
    <div ref={ref} className={`tr-service ${seen ? "is-seen" : ""} ${touched ? "is-touched" : ""} ${held ? "is-held" : ""} ${due ? "is-due" : ""}`}>
      <div className="tr-gauge tr-grab" {...drag}
        onPointerDown={(e) => { setHeld(true); drag.onPointerDown(e); }}
        onPointerUp={(e) => { setHeld(false); drag.onPointerUp(e); setMonths((m) => Math.round(m)); }}
        onPointerCancel={() => { setHeld(false); drag.onPointerCancel(); }}>
        <input type="range" min={0} max={MAX} step={1} value={shown} aria-label={copy.slider} aria-valuetext={`${shown} ${copy.unit}`}
          onChange={(e) => set(Number(e.target.value))} />
        <svg viewBox="0 0 480 330" aria-hidden="true">
          <path d={arc(0, MAX, 205)} className="tr-dial-back" />
          <path d={arc(MAX - 2.2, MAX, 205)} className="tr-dial-hot" />
          {Array.from({ length: 13 }, (_, i) => i * 2).map((m) => {
            const [x1, y1] = polar(m, 178), [x2, y2] = polar(m, m % 6 ? 168 : 158);
            return <path key={m} d={`M${x1} ${y1}L${x2} ${y2}`} className="tr-tick" />;
          })}
          {[0, 6, 12, 18, 24].map((m) => { const [x, y] = m % MAX ? polar(m, 134) : polar(m, 205); return <text key={m} x={x} y={y + (m % MAX ? 9 : 36)}>{m}</text>; })}
          <g className="tr-lamp"><circle cx="240" cy="172" r="27" /><IconIn name="wrench" x={240} y={172} size={30} /></g>
          <g className="tr-needle" style={{ "--m": months / MAX } as CSSProperties}>
            <path d="M240 236L56 247Q50 250 56 253L240 264Z" /><circle cx="240" cy="250" r="24" />
          </g>
          <text x="240" y="318" className="tr-dial-word">{shown} {copy.unit}</text>
        </svg>
        <Arm className="tr-gauge-arm" gone={!seen || touched} />
      </div>
      <div className="tr-handy">
        <p className="tr-label">{copy.phone}</p>
        <div className="tr-chat" aria-live="polite">
          {due ? <p>{copy.message}</p> : <p className="tr-soft">{copy.wait}</p>}
          {booked && <p className="is-mine">{copy.yes}</p>}
        </div>
        <div className="tr-reply">
          {due && !booked && <button type="button" className="fp-btn" onClick={() => setBooked(true)}>{copy.yes}</button>}
          {booked && <p className="tr-slot"><Icon name="calendar" /><span><b>{copy.booked}</b> {copy.who}</span></p>}
        </div>
      </div>
      <p className="tr-fine">{booked ? <strong className="fp-title">{copy.done}</strong> : copy.note}</p>
    </div>
  );
}
