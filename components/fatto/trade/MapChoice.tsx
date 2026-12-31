"use client";

import { useRef, useState, type CSSProperties } from "react";
import type { Said, Trade } from "@/lib/fatto-trades";
import { Arm, Thumb } from "./Arm";
import CityMap from "./CityMap";
import { useTimers } from "./hooks";
import { Icon, type IconName } from "./icons";

/* Where the three places stand on the map: the first is the one the hand points at. */
const SPOTS = [["68%", "37%"], ["24%", "32%"], ["45%", "45%"]];

/**
 * The page's first scene. The owner becomes the customer: it hurts, it's half past two, there are three
 * places on the map. Two of them don't say enough; the third answers.
 */
export default function MapChoice({ time, icon, copy, ui }: {
  time: string;
  icon: IconName;
  copy: Said<Trade["map"]>;
  ui: { want: string; another: string };
}) {
  const [pick, setPick] = useState<number | null>(null);
  const [step, setStep] = useState<"card" | "calling" | "done">("card");
  const [failed, setFailed] = useState<number[]>([]);
  const { after, clear } = useTimers();
  const pins = useRef<(HTMLButtonElement | null)[]>([]);
  const good = pick === 2;
  const place = pick === null ? null : copy.places[pick];

  const open = (i: number) => {
    clear();
    setPick(i);
    setStep("card");
  };
  const call = () => {
    if (pick === null) return;
    setStep("calling");
    after(1300, () => {
      setStep("done");
      if (pick !== 2) setFailed((f) => (f.includes(pick) ? f : [...f, pick]));
    });
  };
  const next = () => {
    clear();
    const left = [0, 1, 2].find((i) => i !== pick && !failed.includes(i)) ?? 2;
    setPick(null);
    pins.current[left]?.focus({ preventScroll: true });
  };

  return (
    <div className="tr-map">
      <CityMap />
      <p className="tr-search">
        <b>{time}</b>
        <Icon name="search" />
        <span style={{ "--n": copy.query.length } as CSSProperties}>{copy.query}</span>
      </p>
      <ul className="tr-pins">
        {copy.names.map((name, i) => (
          <li key={name} style={{ left: SPOTS[i][0], top: SPOTS[i][1], "--i": i } as CSSProperties}
            className={`${pick === i ? "is-on" : ""} ${failed.includes(i) ? "is-off" : ""} ${pick === i && step === "calling" ? "is-ringing" : ""}`}>
            <button type="button" ref={(el) => { pins.current[i] = el; }} aria-pressed={pick === i} onClick={() => open(i)}>
              <span className="tr-drop"><Icon name={icon} /></span>
              <span className="tr-name">{name}</span>
            </button>
          </li>
        ))}
      </ul>
      <Arm className="tr-map-arm" turn={52} gone={pick !== null || failed.length > 0} style={{ "--x": `calc(${SPOTS[0][0]} + 1.7rem)`, "--y": `calc(${SPOTS[0][1]} - 2.2rem)` } as CSSProperties} />
      <p className={`tr-prompt ${pick !== null ? "is-gone" : ""}`}>{copy.prompt}</p>
      <div className={`tr-call ${pick !== null ? "is-up" : ""} ${step === "done" ? (good ? "is-good" : "is-bad") : ""}`} aria-live="polite">
        {good && step === "done" && <Thumb />}
        {place && step !== "done" && (
          <div key={pick} className="tr-call-in">
            <p className="fp-title">{copy.names[pick!]}</p>
            <dl>
              {place.rows.map((row) => (
                <div key={row.label} className={row.ok ? "" : "is-missing"}>
                  <dt><Icon name={row.icon} />{row.label}</dt>
                  <dd>{row.value}<Icon name={row.ok ? "check" : "unknown"} /></dd>
                </div>
              ))}
            </dl>
            <button type="button" className="fp-btn tr-dial" onClick={call} disabled={step === "calling"}>
              {step === "calling" ? place.wait : place.act}
            </button>
          </div>
        )}
        {place && step === "done" && (
          <div className="tr-call-in tr-outcome">
            <p className="fp-title">{place.out[0]}</p>
            <p>{place.out[1]}</p>
            {good && <p><strong>{copy.verdict}</strong></p>}
            {good
              ? <a href="#demo" className="fp-btn">{ui.want}</a>
              : <button type="button" className="fp-btn" onClick={next}>{ui.another}</button>}
          </div>
        )}
      </div>
    </div>
  );
}
