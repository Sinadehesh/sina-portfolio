"use client";

import { useState, type CSSProperties } from "react";
import type { Said, calmPhone } from "@/lib/fatto-trades";
import { Arm } from "./Arm";
import { useSeen } from "./hooks";
import { Icon, IconIn } from "./icons";

const HOLES = Array.from({ length: 10 }, (_, i) => {
  const a = ((i * 30 - 60) * Math.PI) / 180;
  return [200 + 43 * Math.cos(a), 232 + 43 * Math.sin(a)].map((n) => n.toFixed(1));
});

/** Dentists: the phone on the desk rings for four everyday questions. Each one the website answers calms it down. */
export default function CalmPhone({ copy }: { copy: Said<typeof calmPhone> }) {
  const [answered, setAnswered] = useState<number[]>([]);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const left = copy.questions.length - answered.length;
  return (
    <div ref={ref} className={`tr-calm ${seen ? "is-seen" : ""} ${left ? "" : "is-calm"}`} style={{ "--left": left } as CSSProperties}>
      <div className="tr-desk">
        <svg viewBox="0 0 400 330" aria-hidden="true">
          <g className="tr-rings" key={`r${left}`}>
            {["M34 40Q6 74 24 116", "M10 22Q-32 76 -6 136"].slice(0, Math.ceil(left / 2)).map((d) => <path key={d} d={d} />)}
            {["M366 40Q394 74 376 116", "M390 22Q432 76 406 136"].slice(0, Math.ceil(left / 2)).map((d) => <path key={d} d={d} />)}
          </g>
          <path className="tr-body" d="M136 150v-34h34v26h60v-26h34v34q22 4 28 32l22 112q4 30-26 30H112q-30 0-26-30l22-112q6-28 28-32Z" />
          <circle className="tr-face" cx="200" cy="232" r="66" />
          {HOLES.map(([x, y]) => <circle key={x + y} className="tr-hole" cx={x} cy={y} r="8.5" />)}
          <IconIn name="tooth" x={200} y={232} size={42} className="tr-mark" />
          <g className="tr-handset" key={left}>
            <path d="M88 82Q200 14 312 82" fill="none" strokeWidth="42" />
            <rect x="46" y="66" width="82" height="50" rx="17" />
            <rect x="272" y="66" width="82" height="50" rx="17" />
          </g>
        </svg>
        <p className="tr-status" role="status">
          {left ? <>{copy.ringing}<b>{copy.left.replace("{n}", String(left))}</b></> : copy.done}
        </p>
        <button type="button" className="fp-link" hidden={left > 0} onClick={() => setAnswered([])}>{copy.again}</button>
      </div>
      <ul className="tr-asks">
        {copy.questions.map((q, i) => {
          const on = answered.includes(i);
          return (
            <li key={q.ask}>
              <button type="button" className={`tr-ask ${on ? "is-on" : ""}`} aria-pressed={on} onClick={() => !on && setAnswered([...answered, i])}>
                <span aria-hidden={on}>{q.ask}</span>
                <span aria-hidden={!on}><small>{q.ask}</small><strong><Icon name="check" />{q.answer}</strong></span>
              </button>
              {i === 0 && <Arm className="tr-ask-arm" gone={!seen || answered.length > 0} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
