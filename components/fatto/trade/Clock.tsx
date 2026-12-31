"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { POINT } from "./Arm";
import { Icon, type IconName } from "./icons";

export interface Moment {
  id: string;
  icon: IconName;
  path: string;
  short: string;
  time: string;
  need: string;
  seek: string;
}

/** Where "14:30" is on a clock face, in degrees from twelve. */
const degrees = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return ((h % 12) + m / 60) * 30;
};
/** The shortest way round from one angle to another. */
const turn = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180;
/* The finger is a little to the side of the arm, so the drawing itself points at 186.5 degrees. */
const LEAN = 186.5;

/**
 * The first screen: the logo's hand is the hand of a clock. It opens on the moment nearest to the visitor's
 * own time; turn it, tap an icon or use the arrow keys, and the page becomes that trade's.
 */
export default function Clock({ moments, title, hint, choose, go }: { moments: Moment[]; title: string; hint: string; choose: string; go: string }) {
  const [now, setNow] = useState(0);
  const [angle, setAngle] = useState(() => degrees(moments[0].time));
  const [held, setHeld] = useState(false);
  const [used, setUsed] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const moment = moments[now];

  const pointTo = (i: number) => {
    setNow(i);
    setAngle((a) => a + turn(a, degrees(moments[i].time)));
  };

  // The whole page takes the colours of the trade.
  useEffect(() => {
    const page = root.current?.closest(".tr-hub");
    if (!page) return;
    page.classList.add(`tr-${moment.id}`);
    document.querySelector("meta[name=theme-color]")?.setAttribute("content", getComputedStyle(page).getPropertyValue("--main").trim());
    return () => page.classList.remove(`tr-${moment.id}`);
  }, [moment.id]);

  // It really is "right now": start from the moment closest to the visitor's clock.
  useEffect(() => {
    const d = new Date();
    const minutes = d.getHours() * 60 + d.getMinutes();
    const far = moments.map(({ time }) => {
      const [h, m] = time.split(":").map(Number);
      const gap = Math.abs(h * 60 + m - minutes);
      return Math.min(gap, 1440 - gap);
    });
    const id = window.setTimeout(() => pointTo(far.indexOf(Math.min(...far))), 700);
    return () => window.clearTimeout(id);
    // Once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pointAt = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const to = (Math.atan2(e.clientX - box.left - box.width / 2, -(e.clientY - box.top - box.height / 2)) * 180) / Math.PI;
    const near = moments.map(({ time }) => Math.abs(turn(to, degrees(time))));
    setAngle((a) => a + turn(a, to));
    setNow(near.indexOf(Math.min(...near)));
  };
  const drop = () => {
    if (!start.current) return;
    if (start.current.moved) pointTo(now);
    start.current = null;
    setHeld(false);
  };

  return (
    <div ref={root} className="fp-wrap tr-clockwork">
      <div className="tr-hubtext">
        <h1 className="fp-title">{title}</h1>
        <div className="tr-now" aria-live="polite">
          <div key={moment.id}>
            <p className="tr-clocktime">{moment.time}</p>
            <p><strong>{moment.need}</strong> {moment.seek}</p>
            <a href={moment.path} className="fp-btn" aria-label={`${go}: ${moment.short}`}>{moment.short}<Icon name="send" /></a>
          </div>
        </div>
      </div>
      <div role="radiogroup" aria-label={choose} className={`tr-clock tr-grab ${held ? "is-held" : ""} ${used ? "is-used" : ""} ${Math.cos((angle * Math.PI) / 180) < 0 ? "is-low" : ""}`}
        style={{ "--at": `${angle - LEAN}deg` } as CSSProperties}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          start.current = { x: e.clientX, y: e.clientY, moved: false };
        }}
        onPointerMove={(e) => {
          const from = start.current;
          if (!from) return;
          if (!from.moved && Math.hypot(e.clientX - from.x, e.clientY - from.y) > 6) {
            from.moved = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            setHeld(true);
            setUsed(true);
          }
          if (from.moved) pointAt(e);
        }}
        onPointerUp={drop} onPointerCancel={drop}>
        <svg viewBox="0 0 600 600" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => i).filter((i) => i % 3).map((i) => (
            <path key={i} d="M300 42V62" transform={`rotate(${i * 30} 300 300)`} className="tr-mark-line" />
          ))}
          {([["12", 300, 74], ["3", 540, 312], ["6", 300, 552], ["9", 60, 312]] as const).map(([n, x, y]) => <text key={n} x={x} y={y}>{n}</text>)}
        </svg>
        <p className="tr-hint">{hint}</p>
        {moments.map((m, i) => (
          <div key={m.id} className="tr-spot" style={{ "--a": `${degrees(m.time)}deg` } as CSSProperties}>
            <label>
              <input type="radio" name="trade" checked={now === i} onChange={() => { setUsed(true); pointTo(i); }} />
              <span className="tr-disc"><Icon name={m.icon} /></span>
              <span className="sr-only">{m.short}, {m.time}</span>
            </label>
          </div>
        ))}
        <svg viewBox="0 0 600 600" aria-hidden="true" style={{ pointerEvents: "none" }}>
          <g className="tr-lancet">
            <g transform="translate(300 300) scale(.5) translate(-122 156)" dangerouslySetInnerHTML={{ __html: POINT.replace("y='-2200' width='112' height='2222'", "y='-236' width='112' height='258'") }} />
          </g>
          <circle cx="300" cy="300" r="17" fill="var(--ink)" /><circle cx="300" cy="300" r="6" fill="#fff" />
        </svg>
      </div>
    </div>
  );
}
