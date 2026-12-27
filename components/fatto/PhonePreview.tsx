"use client";

import { useState } from "react";

type Screen = { src: string; alt: string; label: string };

/** Saved screens from the real client site, never a live review link. */
export default function PhonePreview({ screens, label, url }: { screens: Screen[]; label: string; url: string }) {
  const [index, setIndex] = useState(0);
  return (
    <>
      <a className="ft-phone" href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
        <span className="ft-screen">
          {screens.map((s, i) => (
            <img key={s.src} src={s.src} alt={s.alt} width={i === 0 ? 624 : 780}
              height={i === 0 ? 1280 : 1328} fetchPriority={i === 0 ? "high" : "low"}
              aria-hidden={i !== index} className={index === i ? "active" : ""} />
          ))}
        </span>
      </a>
      <div role="group" aria-label="Turkish Bar, Torino" className="ft-switch ft-js">
        {screens.map((s, i) => (
          <button type="button" key={s.src} aria-pressed={i === index} onClick={() => setIndex(i)}>{s.label}</button>
        ))}
      </div>
      <span className="sr-only" aria-live="polite">{screens[index].alt}</span>
    </>
  );
}
