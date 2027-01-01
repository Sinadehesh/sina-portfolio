import type { CSSProperties, ReactNode } from "react";
import type { TradeId } from "@/lib/fatto-trades";
import { Dentist, Mechanic, Receptionist, Shoulders } from "./Giants";
import { Person } from "./People";

/**
 * The visitor's website, drawn as the front of their business: 390 by 300, with room for the sign at the top.
 * One message changes it: the hotel lights up, the bikes fill, the cars roll in, the shutters come down.
 * "fr-spot" is a place that fills in its own turn (--k); "is-in" is taken from the start. Motion: front.css.
 */
const turn = (k: number) => ({ "--k": k }) as CSSProperties;

/** Window by window: where it is, when it lights up (none: a guest is already there) and who looks out. */
const ROOMS: [number, number, number | null, number][] = [
  [65, 110, 3, 1], [135, 110, null, 0], [205, 110, 6, 2], [275, 110, 1, 3],
  [65, 172, 5, 2], [135, 172, 2, 3], [205, 172, null, 1], [275, 172, 7, 0],
  [65, 234, 0, 0], [275, 234, 4, 2],
];
const PANE = "M0 52V24a25 25 0 0 1 50 0v28Z";

function Hotel() {
  return (
    <>
      <path d="M-20-20H410V320H-20Z" fill="var(--deep)" />
      <path d="M38 320V58H352V320Z" fill="var(--main)" />
      <clipPath id="fr-pane"><path d={PANE} /></clipPath>
      {ROOMS.map(([x, y, k, look], i) => (
        <g key={i} transform={`translate(${x} ${y})`} className={`fr-spot ${k === null ? "is-in" : ""}`} style={turn(k ?? 0)}>
          <path className="fr-glass" d={PANE} />
          <g clipPath="url(#fr-pane)"><g className="fr-who"><g transform="translate(3 8) scale(.69)"><Person look={look} /></g></g></g>
          <path d={PANE} stroke="var(--ink)" strokeWidth="5" />
        </g>
      ))}
      <path d="M155 320V270a40 36 0 0 1 80 0v50Z" fill="var(--glow)" stroke="var(--ink)" strokeWidth="6" />
      <g transform="translate(141 200) scale(.4)"><Receptionist /></g>
      <path d="M133 300H257" stroke="var(--ink)" strokeWidth="9" />
    </>
  );
}

/** Bike by bike: where it stands, when it is taken (none: somebody is already on it) and by whom. */
const BIKES: [number, number | null, number][] = [[39, 1, 2], [117, null, 3], [195, 0, 1], [273, 3, 0], [351, 2, 2]];

function Gym() {
  return (
    <>
      <path d="M-20-20H410V320H-20Z" fill="var(--btn)" />
      <path d="M-20 256H410V320H-20Z" fill="var(--ink)" />
      {BIKES.map(([x, k, look], i) => (
        <g key={x} transform={`translate(${x} 198)`} className={`fr-spot ${k === null ? "is-in" : ""}`} style={turn(k ?? 0)}>
          <g className="fr-who">
            <path d="M-30 60V16a20 20 0 0 1 20-20h20a20 20 0 0 1 20 20v44Z" fill={i % 2 ? "var(--pale)" : "#fff"} stroke="var(--ink)" strokeWidth="6" />
            <g transform="translate(-28 -58) scale(.88)"><Person look={look} /></g>
          </g>
          {/* From the front: bars with grips, a wheel, two pedals and a foot. */}
          {[["var(--ink)", 0], ["#fff", 1]].map(([color, inner]) => (
            <g key={color} stroke={color as string}>
              <path d="M0 14V84" strokeWidth={inner ? 13 : 24} />
              <path d="M-22 92H22" strokeWidth={inner ? 6 : 17} />
              <path d="M-17 50v10M17 64v10M-17 60H0M0 64H17" strokeWidth={inner ? 5 : 15} />
              <path d="M-29-2v6a9 9 0 0 0 9 9h40a9 9 0 0 0 9-9v-6" strokeWidth={inner ? 6 : 17} />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

const Car = ({ paint }: { paint: string }) => (
  <g stroke="var(--ink)" strokeWidth="6">
    <path d="M12 74h18v18a5 5 0 0 1-5 5h-8a5 5 0 0 1-5-5ZM70 74h18v18a5 5 0 0 1-5 5h-8a5 5 0 0 1-5-5Z" fill="var(--ink)" />
    <path d="M14 42 22 14c2-6 6-9 12-9h32c6 0 10 3 12 9l8 28Z" fill={paint} />
    <path d="M25 40 31 20c1-4 3-5 6-5h26c3 0 5 1 6 5l6 20Z" fill="var(--pale)" />
    <path d="M6 78V54c0-9 6-14 14-14h60c8 0 14 5 14 14v24c0 4-3 7-7 7H13c-4 0-7-3-7-7Z" fill={paint} />
    <path d="M35 66H65" strokeWidth="18" /><path d="M35 66H65" stroke="#fff" strokeWidth="9" />
    <path d="M16 57h7M77 57h7" stroke="var(--tail)" strokeWidth="11" />
  </g>
);

/** Three bays. In the middle one the mechanic waits, and stays there behind the car. */
function Garage() {
  const bays: [number, string, number | null][] = [[14, "#fff", null], [139, "var(--yes)", 0], [264, "var(--main)", 1]];
  return (
    <>
      <path d="M-20-20H410V320H-20Z" fill="var(--main)" />
      <path d="M-20 284H410V320H-20Z" fill="var(--mid)" />
      <clipPath id="fr-bay"><path d="M0 0H112V200H0Z" /></clipPath>
      {bays.map(([x, paint, k]) => (
        <g key={x} transform={`translate(${x} 124)`} className={`fr-spot ${k === null ? "is-in" : ""}`} style={turn(k ?? 0)}>
          <path d="M0 160V0H112V160Z" fill="var(--deep)" />
          {k === 0 && <g clipPath="url(#fr-bay)"><g transform="translate(-18 24) scale(.5)"><Shoulders /><Mechanic /></g></g>}
          <g clipPath="url(#fr-bay)"><g className="fr-who"><g transform="translate(6 72)"><Car paint={paint} /></g></g></g>
          <path d="M0 11H112" stroke="var(--pale)" strokeWidth="22" strokeLinecap="butt" />
          <path d="M4 7H108M4 16H108" stroke="var(--ink)" strokeWidth="3" />
          <path d="M0 160V0H112V160" stroke="var(--ink)" strokeWidth="8" strokeLinecap="butt" />
        </g>
      ))}
    </>
  );
}

const TOOTH = "M12 6C10.4 4.9 8.9 4 7.3 4 4.9 4 3.4 6 3.4 8.6c0 2.6 1.1 3.9 1.6 6 .5 2.3.7 5.9 2.4 5.9 2 0 1.7-5.3 4.6-5.3s2.6 5.3 4.6 5.3c1.7 0 1.9-3.6 2.4-5.9.5-2.1 1.6-3.4 1.6-6C20.6 6 19.1 4 16.7 4 15.1 4 13.6 4.9 12 6Z";

const Slats = ({ w, h, tooth = false }: { w: number; h: number; tooth?: boolean }) => (
  <g className="fr-slats">
    <path d={`M0 ${-h}H${w}V${h}H0Z`} fill="var(--mid)" />
    <path d={Array.from({ length: Math.floor(h / 15) }, (_, i) => `M0 ${(i + 1) * 15}H${w}`).join("")} stroke="var(--ink)" strokeWidth="3.5" />
    {tooth && <path d={TOOTH} transform={`translate(${w / 2 - 50} 10) scale(4.2)`} fill="var(--main)" stroke="var(--ink)" strokeWidth="1.4" />}
    <path d={`M0 ${h - 4}H${w}`} stroke="var(--ink)" strokeWidth="9" strokeLinecap="butt" />
  </g>
);

/** A practice on a Saturday: the dentist at the window, until the shutters come down. */
function Practice() {
  return (
    <>
      <path d="M-20-20H410V320H-20Z" fill="var(--main)" />
      <path d="M-20 290H410V320H-20Z" fill="var(--ink)" />
      <clipPath id="fr-window"><path d="M0 0H222V132H0Z" /></clipPath>
      <clipPath id="fr-door"><path d="M0 0H84V166H0Z" /></clipPath>
      <g transform="translate(28 122)">
        <path d="M0 0H222V132H0Z" fill="var(--pale)" />
        <g clipPath="url(#fr-window)">
          <path d="M152 20h52M152 46h52M152 72h52" stroke="var(--main)" strokeWidth="7" />
          <g transform="translate(-30 -78) scale(.92)"><Dentist /></g>
          <Slats w={222} h={132} tooth />
        </g>
        <path d="M0 0H222V132H0Z" stroke="var(--ink)" strokeWidth="8" />
        <path d="M-10 136H232" stroke="var(--ink)" strokeWidth="13" />
      </g>
      <g transform="translate(278 122)">
        <path d="M0 0H84V166H0Z" fill="var(--pale)" />
        <path d="M18 20H66V76H18Z" fill="#fff" stroke="var(--ink)" strokeWidth="5" />
        <path d={TOOTH} transform="translate(24 30) scale(1.5)" fill="var(--main)" stroke="var(--ink)" strokeWidth="2.6" />
        <path d="M66 100V116" stroke="var(--ink)" strokeWidth="8" />
        <g clipPath="url(#fr-door)"><Slats w={84} h={166} /></g>
        <path d="M0 166V0H84V166" stroke="var(--ink)" strokeWidth="8" />
      </g>
    </>
  );
}

const FRONTS: Record<TradeId, () => ReactNode> = { hotel: Hotel, gym: Gym, garage: Garage, dentist: Practice };

export default function Front({ id }: { id: TradeId }) {
  return <svg className={`gi fr fr-${id}`} viewBox="0 0 390 300" aria-hidden="true">{FRONTS[id]()}</svg>;
}
