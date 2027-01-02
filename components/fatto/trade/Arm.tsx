import type { CSSProperties } from "react";
import { FATTO_PATH, TAP_HAND, THUMB_HAND } from "../art";

/* The outline takes the page's dark colour; the glove stays white and the sleeve stays red on every page. */
const inked = (art: string) => art.replaceAll("#202020", "var(--ink)");

/** The logo's pointing hand without its dot, on an arm long enough to reach any edge. */
export const POINT = inked(TAP_HAND)
  .replace(/<circle cx='74' cy='299'[^>]*>/, "")
  .replace("y='-168' width='112' height='190'", "y='-2200' width='112' height='2222'");
const THUMB = inked(THUMB_HAND).replace("y='20' width='112' height='260'", "y='20' width='112' height='2400'");

/**
 * The guide: it comes in from an edge, points at the thing to press, taps twice, waits,
 * and leaves for good once the visitor has pressed it. Its fingertip lands on (--x, --y).
 */
export function Arm({ gone = false, turn, className = "", style }: {
  gone?: boolean;
  /** Degrees around the fingertip: 0 comes from above, 90 from the right, 180 from below. Or set --turn in the CSS. */
  turn?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span aria-hidden="true" className={`tr-arm ${gone ? "is-gone" : ""} ${className}`} style={{ ...(turn === undefined ? {} : { "--turn": `${turn}deg` }), ...style } as CSSProperties}>
      <svg viewBox="0 0 220 290" dangerouslySetInnerHTML={{ __html: POINT }} />
    </span>
  );
}

/** Thumb up, for the moment something works. */
export function Thumb({ className = "" }: { className?: string }) {
  return <svg viewBox="-80 -10 330 300" aria-hidden="true" className={`tr-thumb ${className}`} dangerouslySetInnerHTML={{ __html: THUMB }} />;
}

/** The page's one logo: the red arm reaches down from the top of the screen and taps the dot of the "!" once. */
export function Mark() {
  return (
    <svg viewBox="30 40 660 290" role="img" aria-label="Fatto!" className="tr-mark-logo">
      <path d={FATTO_PATH} fill="var(--on-main)" />
      <g transform="translate(518 26) scale(.86)">
        <circle cx="74" cy="299" r="25" fill="var(--on-main)" />
        <g className="tr-mark-hand" dangerouslySetInnerHTML={{ __html: POINT }} />
      </g>
    </svg>
  );
}
