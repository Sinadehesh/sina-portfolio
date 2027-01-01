import type { ReactNode } from "react";

/**
 * The top of each page: the owner from the street, carrying what the problem costs in a year. The number is
 * the weight, so the more the visitor loses, the deeper the owner goes. `load` runs from 0 (light) to 1.
 * Everything is drawn 390 wide, like a phone; the owner has a layer of their own, so that the page turn can
 * bring them over from the street.
 */
export function Scene({ tall, load, back, children, front }: {
  tall: number;
  load: number;
  back?: ReactNode;
  children: ReactNode;
  front?: ReactNode;
}) {
  return (
    <div className="tr-scene" aria-hidden="true" style={{ "--tall": tall, "--load": Number(load.toFixed(3)) } as React.CSSProperties}>
      {back && <svg className="gi" viewBox={`0 0 390 ${tall}`}>{back}</svg>}
      {children}
      {front && <svg className="gi tr-in-front" viewBox={`0 0 390 ${tall}`}>{front}</svg>}
    </div>
  );
}

/** How heavy a sum feels. Each doubling adds the same amount, so the slider always does something. */
export const weigh = (euro: number, light: number, heavy: number) =>
  Math.min(1, Math.max(0, Math.log(euro / light) / Math.log(heavy / light)));

/** Widths in the display font, in em, to keep any sum inside its object. Letters are about .55. */
const WIDE: Record<string, number> = { "0": .565, "1": .379, "2": .566, "3": .565, "4": .551, "5": .493, "6": .521, "7": .522, "8": .541, "9": .521, "€": .569, ".": .22, ",": .223, "−": .54 };
export const ems = (text: string) => [...text].reduce((sum, c) => sum + (WIDE[c] ?? .55) - .03, 0);
/** The biggest letters, up to `size`, with which the text still fits in `room`. */
export const fit = (text: string, room: number, size: number) => Math.min(size, Math.round((room / ems(text)) * 10) / 10);
