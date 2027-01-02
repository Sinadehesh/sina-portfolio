import type { ReactNode } from "react";
import type { Said, hub } from "@/lib/fatto-trades";
import Giant from "./Giants";

type Id = keyof typeof hub.street.signs;

/* What you see when the shutter is up: 200 by 210. */
const INSIDE: Record<Id, ReactNode> = {
  bar: (
    <>
      <path className="k" d="M52 0v30M100 0v18M148 0v30" fill="none" />
      <path className="k" d="M32 52a20 20 0 0 1 40 0ZM80 40a20 20 0 0 1 40 0ZM128 52a20 20 0 0 1 40 0Z" fill="var(--main)" />
      <rect className="k" x="92" y="80" width="88" height="54" rx="10" fill="var(--main)" />
      <path className="k" d="M92 100h88M116 112v10M156 112v10" fill="none" />
      <path className="st-steam" d="M40 98c-7-7 7-12 0-21M56 98c-7-7 7-12 0-21" />
      <path className="k" d="M28 108h40v8a16 16 0 0 1-16 16h-8a16 16 0 0 1-16-16Z" fill="#fff" />
      <path d="M-6 140h212v80H-6Z" fill="var(--ink)" />
      <rect className="k" x="-10" y="134" width="220" height="16" fill="#fff" />
    </>
  ),
  dentist: (
    <>
      <path className="st-beam" d="M72 74 26 180h126L114 58Z" fill="#fff" />
      <path className="k" d="M206 22h-70l-34 30" fill="none" />
      <rect className="k" x="66" y="42" width="54" height="26" rx="10" transform="rotate(-22 93 55)" fill="#fff" />
      <path d="M92 170v36M58 204h70" stroke="var(--ink)" strokeWidth="13" />
      <g className="st-chair">
        <path d="M40 158h62l44-66" stroke="var(--ink)" strokeWidth="39" />
        <path d="M40 158h62l44-66" stroke="var(--main)" strokeWidth="26" />
      </g>
    </>
  ),
  garage: (
    <>
      <path d="M16-4v214M184-4v214" stroke="var(--ink)" strokeWidth="13" />
      <g className="st-lift">
        <path d="M16 170h36M184 170h-36" stroke="var(--ink)" strokeWidth="10" />
        <path className="k" d="M28 158v-26c0-4 3-7 7-8l14-4 16-27c3-5 7-7 12-7h50c6 0 9 2 12 6l19 28 11 3c4 1 6 4 6 8v27Z" fill="var(--btn)" />
        <path className="k" d="M79 98h20v24H63l12-21c1-2 2-3 4-3ZM109 98h16c2 0 3 1 4 2l15 22h-35Z" fill="#fff" />
        <circle cx="62" cy="160" r="18" fill="var(--ink)" /><circle cx="62" cy="160" r="7" fill="#fff" />
        <circle cx="140" cy="160" r="18" fill="var(--ink)" /><circle cx="140" cy="160" r="7" fill="#fff" />
      </g>
    </>
  ),
  gym: (
    <>
      <path d="M88 156v54M112 156v54" stroke="var(--ink)" strokeWidth="18" />
      <path d="M74 116c0-5 4-8 8-8h36c4 0 8 3 8 8l-7 52H81Z" fill="var(--ink)" />
      <circle cx="100" cy="86" r="16" fill="var(--ink)" />
      <g className="st-press">
        <path d="M72 74v52M128 74v52" stroke="var(--ink)" strokeWidth="15" />
        <path d="M14 70h172" stroke="var(--ink)" strokeWidth="9" />
        <path className="k" d="M22 38h16v64H22ZM42 48h12v44H42ZM162 38h16v64h-16ZM146 48h12v44h-12Z" fill="var(--btn)" />
      </g>
    </>
  ),
  hotel: (
    <>
      <path className="st-beam" d="M118 62h44l44 96H74Z" fill="#fff" />
      <path className="k" d="M140-4v32" fill="none" />
      <path className="k" d="M116 60l12-32h24l12 32Z" fill="var(--main)" />
      <rect className="k" x="16" y="104" width="18" height="96" rx="7" fill="var(--mid)" />
      <path d="M176 184v20" stroke="var(--ink)" strokeWidth="12" />
      <rect className="k" x="30" y="158" width="152" height="30" rx="10" fill="#fff" />
      <path className="k" d="M84 158h88c6 0 10 4 10 10v8H84Z" fill="var(--main)" />
      <rect className="k" x="38" y="136" width="42" height="24" rx="11" fill="#fff" />
    </>
  ),
};

/** How big each name can be on its wall, in hundredths of the wall's width. */
const SIZE: Record<string, number> = { Bar: 38, Dentist: 24.5, Dentista: 21.6, Garage: 25.5, Officina: 23.4, Gym: 35, Palestra: 22.4, Hotel: 32.5 };

export interface Door { id: Id; path: string }

/**
 * A street with five shops, each one a big link to its page. On every roof an owner is stuck in the giant
 * object of their trade, and comes free when you touch the shop. No scripts: all of it is in the stylesheets.
 */
export default function Street({ doors, copy }: { doors: Door[]; copy: Said<typeof hub.street> }) {
  return (
    <main className="st">
      <div className="st-head">
        <h1 className="fp-title">{copy.h1}</h1>
        <p><b>{copy.tap}</b> {copy.lede}</p>
      </div>
      <ul className="st-street" id="opening">
        {doors.map(({ id, path }, i) => {
          const [name, more] = copy.signs[id];
          return (
            <li key={id} className={`tr-${id} st-shop`} style={{ "--i": i, "--size": SIZE[name] } as React.CSSProperties}>
              <a href={path} className="g-lift">
                <span className="st-front" aria-hidden="true">
                  <svg className="st-inside" viewBox="0 0 200 210" preserveAspectRatio="xMidYMax slice">{INSIDE[id]}</svg>
                  <span className="st-shutter" />
                  <span className="st-enter">{copy.enter}</span>
                </span>
                <Giant id={id} halo={id === "gym"} className="st-giant" />
                <span className="st-name"><b>{name}</b> <small>{more}</small></span>
              </a>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
