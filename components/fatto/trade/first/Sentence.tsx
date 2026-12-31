"use client";

import { useEffect, useRef, useState } from "react";
import type { Said, hub } from "@/lib/fatto-trades";
import { useTimers } from "../hooks";
import { Icon } from "../icons";
import type { Door } from "./Street";

/**
 * Idea B. The visitor reads their own sentence: "Ho un hotel e voglio meno commissioni."
 * Pointing at a line (or tapping it) finishes the sentence and floods the screen with that trade's colour.
 */
export default function Sentence({ doors, copy }: { doors: Door[]; copy: Said<typeof hub.sentence> }) {
  const [at, setAt] = useState(0);
  const [before, setBefore] = useState(0);
  const root = useRef<HTMLElement>(null);
  const pressed = useRef<number | null>(null);
  const { after, clear } = useTimers();

  const pick = (i: number) => {
    if (i === at) return;
    setBefore(at);
    setAt(i);
  };

  // Once, on arrival: the colour runs down the five lines and comes back to the first.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    [1, 2, 3, 4, 0].forEach((i, step) => after(900 + step * 420, () => setAt((now) => { setBefore(now); return i; })));
  }, [after]);

  // The bar at the top takes the colours too.
  useEffect(() => {
    const page = root.current?.closest(".tr-hub");
    const names = doors.map((d) => `tr-${d.id}`);
    page?.classList.remove(...names);
    page?.classList.add(names[at]);
    return () => { page?.classList.remove(names[at]); page?.classList.add("tr-bar"); };
  }, [at, doors]);

  return (
    <main ref={root} className="se" onPointerDown={clear}>
      <span aria-hidden="true" className={`se-flood tr-${doors[before].id}`} />
      <span key={at} aria-hidden="true" className={`se-flood is-new tr-${doors[at].id}`} style={{ "--row": at } as React.CSSProperties} />
      <h1 className="sr-only">{copy.label}</h1>
      <ul className="fp-wrap se-lines" style={{ "--row": at } as React.CSSProperties}>
        {doors.map(({ id, path }, i) => {
          const [what, want] = copy.rows[id];
          const on = i === at;
          return (
            <li key={id} className={on ? "is-on" : ""} style={{ "--i": i } as React.CSSProperties}>
              <a href={path} aria-label={`${copy.have} ${what} ${want}`}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") { clear(); pick(i); } }}
                onPointerDown={() => { pressed.current = at; }}
                onFocus={() => { clear(); pick(i); }}
                onClick={(e) => { if (pressed.current !== null && pressed.current !== i) { e.preventDefault(); pick(i); } pressed.current = null; }}>
                <span className="fp-title se-what"><i>{copy.have}&nbsp;</i>{what}</span>
                <span className="se-more">
                  <span>
                    <span className="fp-title se-want">{want}</span>
                    <span className="fp-btn">{copy.go}<Icon name="send" /></span>
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
