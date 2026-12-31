"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import type { Said, Trade, tradeUi } from "@/lib/fatto-trades";
import { Arm } from "./Arm";
import { useDrag, useSeen, useTimers } from "./hooks";
import { Icon, type IconName } from "./icons";

const DAYS = 7;
/** Which text belongs to each moment of the week. The three dates on the line are 0, 2 (48 hours) and 7. */
const stepAt = (day: number) => (day < 1.4 ? 0 : day < 3.2 ? 1 : day < 6.7 ? 2 : 3);

/** Drag the hand along the week: the website in the phone puts itself together. */
export default function SevenDays({ copy, ui, icon, children }: {
  copy: Said<Trade["week"]>;
  ui: Said<(typeof tradeUi)["week"]>;
  icon: IconName;
  /** The section's heading. */
  children: ReactNode;
}) {
  const [day, setDay] = useState(0);
  const [held, setHeld] = useState(false);
  const [touched, setTouched] = useState(false);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const { after, clear } = useTimers();
  const drag = useDrag((part) => { clear(); setTouched(true); setDay(part * DAYS); });
  const step = stepAt(day);
  const on = (at: number) => (day >= at ? "is-on" : "");

  // Shows how it works once: the hand slides to "48 hours" and stops there.
  useEffect(() => {
    if (seen) after(500, () => setDay((d) => d || 2));
  }, [seen, after]);

  return (
    <div ref={ref} className={`tr-week ${held ? "is-held" : ""}`} style={{ "--part": day / DAYS } as CSSProperties}>
      <div className="tr-plan">
      {children}
      <div className="tr-steps" aria-live="polite">
        {ui.steps.map((s, i) => (
          <div key={s.head} className={i === step ? "is-on" : ""} aria-hidden={i !== step}>
            <p className="fp-title">{s.head}</p>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
      </div>
      <div className="tr-mobile" aria-hidden="true">
        <div className="tr-screen">
          <p className={`tr-url ${on(6.7)}`}><i />www</p>
          <div className={`tr-cover ${on(0.9)}`}><Icon name={icon} /></div>
          <div className="tr-sheet">
            <p className={`fp-title tr-pop ${on(1.3)}`}>{copy.name}</p>
            <p className={`tr-pop ${on(1.8)}`}><Icon name="clock" />{copy.hours}</p>
            <p className={`tr-chips tr-pop ${on(3.2)}`}>{copy.services.map((s) => <span key={s}>{s}</span>)}</p>
            <p className={`tr-strip tr-pop ${on(4.4)}`}><Icon name="pin" /></p>
            <p className={`tr-press tr-pop ${on(5.8)}`}>{copy.button}</p>
          </div>
          <p className={`tr-langs ${on(5.1)}`}><b>IT</b> EN</p>
          <div className={`tr-sent ${day >= 0.9 ? "" : "is-on"}`}><Icon name={icon} /><span>{copy.name}</span></div>
        </div>
        <span className={`tr-badge ${step === 1 ? "is-on" : ""}`}>Demo</span>
      </div>
      <div className="tr-track tr-grab" {...drag}
        onPointerDown={(e) => { setHeld(true); drag.onPointerDown(e); }}
        onPointerUp={(e) => { setHeld(false); drag.onPointerUp(e); setDay((d) => Math.round(d)); }}
        onPointerCancel={() => { setHeld(false); drag.onPointerCancel(); }}>
        <input type="range" min={0} max={DAYS} step={1} value={Math.round(day)} aria-label={ui.slider}
          aria-valuetext={`${Math.round(day)}: ${ui.steps[step].head}`}
          onChange={(e) => { clear(); setTouched(true); setDay(Number(e.target.value)); }} />
        <span className="tr-line"><i /></span>
        {ui.stops.map((s, i) => (
          <span key={s} className={`tr-stop ${["is-first", "", "is-last"][i]} ${day >= [0, 2, 7][i] ? "is-on" : ""}`} style={{ "--at": [0, 2, 7][i] / DAYS } as CSSProperties}>{s}</span>
        ))}
        <span className={`tr-knob ${touched ? "" : "is-new"}`}><Arm turn={176} /></span>
      </div>
    </div>
  );
}
