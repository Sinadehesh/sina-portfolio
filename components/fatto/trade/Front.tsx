import type { CSSProperties, ReactNode } from "react";
import type { TradeId } from "@/lib/fatto-trades";
import { Dentist, Mechanic, Receptionist, Shoulders } from "./Giants";
import { Person } from "./People";

/**
 * The visitor's website, drawn as the front of their business: 390 by 300, with room for the sign at the top.
 * One message changes it: the hotel opens for the season, a class fills the room, the garage opens on a Saturday, the
 * practice closes. "fr-spot" is a place that changes in its own turn (--k). Motion: front.css.
 */
const turn = (k: number, hide?: string) => ({ "--k": k, "--hide": hide }) as CSSProperties;

/** Window by window: where it is, when it lights up and who looks out. */
const ROOMS: [number, number, number, number][] = [
  [65, 110, 4, 1], [135, 110, 6, 0], [205, 110, 7, 2], [275, 110, 3, 3],
  [65, 172, 2, 2], [135, 172, 5, 3], [205, 172, 1, 1], [275, 172, 7, 0],
  [65, 234, 3, 0], [275, 234, 1, 2],
];
const PANE = "M0 52V24a25 25 0 0 1 50 0v28Z";

function Hotel() {
  return (
    <>
      <path d="M-20-20H410V320H-20Z" fill="var(--deep)" />
      <path d="M38 320V58H352V320Z" fill="var(--main)" />
      <clipPath id="fr-pane"><path d={PANE} /></clipPath>
      {ROOMS.map(([x, y, k, look], i) => (
        <g key={i} transform={`translate(${x} ${y})`} className="fr-spot" style={turn(k)}>
          <path className="fr-glass" d={PANE} />
          <g clipPath="url(#fr-pane)"><g className="fr-who"><g transform="translate(3 8) scale(.69)"><Person look={look} /></g></g></g>
          <path d={PANE} stroke="var(--ink)" strokeWidth="5" />
        </g>
      ))}
      {/* The door opens first, with the receptionist in it. */}
      <clipPath id="fr-entry"><path d="M155 300V270a40 36 0 0 1 80 0v30Z" /></clipPath>
      <g className="fr-spot" style={turn(0, "80px")}>
        <path className="fr-glass" d="M155 320V270a40 36 0 0 1 80 0v50Z" />
        <g clipPath="url(#fr-entry)"><g className="fr-who"><g transform="translate(141 200) scale(.4)"><Receptionist /></g></g></g>
        <path d="M155 320V270a40 36 0 0 1 80 0v50Z" stroke="var(--ink)" strokeWidth="6" />
      </g>
      <path d="M133 300H257" stroke="var(--ink)" strokeWidth="9" />
    </>
  );
}

/** Mat by mat: where it lies, when somebody sits down on it and who. */
const MATS: [number, number, number, string][] = [[49, 2, 2, "#fff"], [122, 3, 3, "var(--pale)"], [195, 0, 1, "#fff"], [268, 1, 0, "var(--pale)"], [341, 4, 2, "#fff"]];

/** A room with a bar along the wall. When the class is on the timetable, everybody is on their mat with their arms up. */
function Gym() {
  return (
    <>
      <path d="M-20-20H410V320H-20Z" fill="var(--btn)" />
      <path d="M-20 196H410" stroke="var(--ink)" strokeWidth="17" /><path d="M-20 196H410" stroke="#fff" strokeWidth="5" />
      <path d="M-20 240H410V320H-20Z" fill="var(--ink)" />
      {MATS.map(([x, k, look, shirt]) => (
        <g key={x} transform={`translate(${x} 0)`} className="fr-spot" style={turn(k)}>
          <path d="M-22 258H22L33 290H-33Z" fill="var(--pale)" />
          <g className="fr-who">
            <path d="M-12 226C-40 204-33 158-4 128M12 226C40 204 33 158 4 128" stroke="var(--ink)" strokeWidth="20" />
            <path d="M-12 226C-40 204-33 158-4 128M12 226C40 204 33 158 4 128" stroke="#fff" strokeWidth="9" />
            <path d="M-19 268V230c0-9 8-14 19-14s19 5 19 14v38Z" fill={shirt} stroke="var(--ink)" strokeWidth="6" />
            <path d="M-31 272c0-10 14-15 31-15s31 5 31 15c0 7-12 9-31 9s-31-2-31-9Z" fill="var(--btn)" stroke="var(--ink)" strokeWidth="6" />
            <g transform="translate(-23 164) scale(.72)"><Person look={look} /></g>
          </g>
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

/** Three bays behind three shutters: two cars, and the mechanic with the spanner in the middle. */
function Garage() {
  const bays: [number, string | null][] = [[14, "#fff"], [139, null], [264, "var(--yes)"]];
  return (
    <>
      <path d="M-20-20H410V320H-20Z" fill="var(--main)" />
      <path d="M-20 284H410V320H-20Z" fill="var(--mid)" />
      <clipPath id="fr-bay"><path d="M0 22H112V160H0Z" /></clipPath>
      {bays.map(([x, paint], k) => (
        <g key={x} transform={`translate(${x} 124)`} className="fr-spot" style={turn(k)}>
          <path d="M0 160V0H112V160Z" fill="var(--deep)" />
          <g clipPath="url(#fr-bay)">
            {paint ? <g transform="translate(6 64)"><Car paint={paint} /></g> : <g transform="translate(-28 40) scale(.58)"><Shoulders /><Mechanic /></g>}
            <g transform="translate(0 4)"><Slats w={112} h={156} /></g>
          </g>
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
