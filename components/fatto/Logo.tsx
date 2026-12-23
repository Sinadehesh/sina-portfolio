import { FATTO_PATH, OPENING, TAP_HAND } from "./art";

const INK = "#202020";

/** The opening logo: the hand pushes "Fatt" and "!" apart and stays as the "o". Its arm ends at the bottom edge. */
export function FattoOpening({ className = "" }: { className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: OPENING }} />;
}

/** The still wordmark for the top bar and the footer: the finger taps the dot and makes the "!". */
export function FattoMark({ className = "", color = INK }: { className?: string; color?: string }) {
  return (
    <svg viewBox="30 20 660 310" role="img" aria-label="Fatto!" className={`block ${className}`}>
      <path d={FATTO_PATH} fill={color} />
      <g transform="translate(518 26) scale(.86)" dangerouslySetInnerHTML={{ __html: TAP_HAND.replace(/(<circle cx='74'[^>]*fill=')[^']*/, `$1${color}`) }} />
    </svg>
  );
}

/** One gloved hand on its own, cropped by `viewBox`. */
export function Hand({ art, viewBox, className = "" }: { art: string; viewBox: string; className?: string }) {
  return <svg viewBox={viewBox} aria-hidden="true" className={className} dangerouslySetInnerHTML={{ __html: art }} />;
}
