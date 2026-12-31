import type { ReactNode } from "react";
import type { Said, hub } from "@/lib/fatto-trades";

type Id = keyof typeof hub.street.signs;

/* What stands on each roof: 200 by 160, standing on y = 160. Class "k" draws the thick outline. */
const ON_ROOF: Record<Id, ReactNode> = {
  bar: (
    <>
      <path className="st-steam" d="M66 46c-10-9 9-17 0-30M92 46c-10-9 9-17 0-30M118 46c-10-9 9-17 0-30" />
      <path className="k st-loop" d="M146 76h10a20 20 0 0 1 0 40h-14" />
      <path className="k" d="M34 62h116v36a42 42 0 0 1-42 42H76a42 42 0 0 1-42-42Z" fill="#fff" />
      <path d="M38 66h108v12H38Z" fill="var(--ink)" />
      <path className="k" d="M12 142h160c-5 11-15 16-30 16H42c-15 0-25-5-30-16Z" fill="#fff" />
    </>
  ),
  dentist: (
    <>
      <path className="k" d="M100 28C87 19 75 12 62 12 42 12 30 28 30 50c0 22 9 33 13 50 4 20 6 58 20 58 17 0 14-46 37-46s20 46 37 46c14 0 16-38 20-58 4-17 13-28 13-50 0-22-12-38-32-38-13 0-25 7-38 16Z" fill="#fff" />
      <path className="st-shine" d="M50 52c0-10 5-17 13-19" />
      <path className="st-star" d="M178 6l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="var(--ink)" />
    </>
  ),
  garage: (
    <g className="st-wheel">
      <circle className="k" cx="100" cy="90" r="66" fill="var(--ink)" />
      <circle cx="100" cy="90" r="47" fill="#fff" />
      <path d="M100 90V48M100 90l40-13M100 90l25 34M100 90l-25 34M100 90l-40-13" stroke="var(--mid)" strokeWidth="15" />
      <circle className="k" cx="100" cy="90" r="14" fill="var(--btn)" />
    </g>
  ),
  gym: (
    <>
      <path className="k" d="M66 84h68v24H66Z" fill="#fff" />
      <rect className="k" x="8" y="60" width="24" height="72" rx="9" fill="var(--btn)" />
      <rect className="k" x="168" y="60" width="24" height="72" rx="9" fill="var(--btn)" />
      <rect className="k" x="34" y="36" width="32" height="121" rx="11" fill="var(--btn)" />
      <rect className="k" x="134" y="36" width="32" height="121" rx="11" fill="var(--btn)" />
    </>
  ),
  hotel: (
    <>
      <path className="st-steam st-ding" d="M34 62 18 46M166 62l16-16M100 24V6" />
      <g className="st-bell">
        <rect className="k" x="91" y="40" width="18" height="22" rx="6" fill="var(--mid)" />
        <path className="k" d="M38 126a62 66 0 0 1 124 0Z" fill="#fff" />
        <path className="st-shine" d="M60 108c4-18 13-29 27-34" />
      </g>
      <rect className="k" x="20" y="128" width="160" height="28" rx="10" fill="var(--mid)" />
    </>
  ),
};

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

export interface Door { id: Id; path: string }

/**
 * Idea A. A street with five shops. The giant objects land on the roofs, the shutters go up, and every
 * shop is one big link to its page. No scripts: the motion is all in the stylesheet.
 */
export default function Street({ doors, copy }: { doors: Door[]; copy: Said<typeof hub.street> }) {
  return (
    <main className="st">
      <div className="st-head">
        <h1 className="fp-title">{copy.h1}</h1>
        <p>{copy.lede}</p>
      </div>
      <ul className="st-street">
        {doors.map(({ id, path }, i) => (
          <li key={id} className={`tr-${id} st-shop`} style={{ "--i": i } as React.CSSProperties}>
            <a href={path}>
              <svg className="st-object" viewBox="0 0 200 160" aria-hidden="true">{ON_ROOF[id]}</svg>
              <span className="st-wall" aria-hidden="true"><i /><i /><i /></span>
              <span className="st-sign"><b>{copy.signs[id][0]}</b> <small>{copy.signs[id][1]}</small></span>
              <span className="st-front">
                <svg className="st-inside" viewBox="0 0 200 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true">{INSIDE[id]}</svg>
                <span className="st-shutter" aria-hidden="true" />
                <span className="st-enter">{copy.enter}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
