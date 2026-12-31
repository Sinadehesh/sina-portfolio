"use client";

import type { CSSProperties } from "react";

export interface Knob { id: string; label: string; value: number; shown: string; min: number; max: number; step: number }

/** The visitor's own numbers, under every sum. */
export default function Knobs({ knobs, onChange }: { knobs: Knob[]; onChange: (id: string, value: number) => void }) {
  return (
    <div className="tr-knobs">
      {knobs.map(({ id, label, value, shown, min, max, step }) => (
        <div key={id}>
          <label htmlFor={`knob-${id}`}>{label}</label>
          <output htmlFor={`knob-${id}`} className="fp-title">{shown}</output>
          <input id={`knob-${id}`} type="range" min={min} max={max} step={step} value={value} aria-valuetext={shown}
            style={{ "--p": `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
            onChange={(e) => onChange(id, Number(e.target.value))} />
        </div>
      ))}
    </div>
  );
}
