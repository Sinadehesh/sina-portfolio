"use client";

import type { ReactNode } from "react";
import type { TradeId } from "@/lib/fatto-trades";
import { POINT } from "./Arm";
import { BigCar, Cloche, Dentist, Lifter, Mechanic, Plates, Receptionist, Tooth } from "./Giants";
import { useSeen } from "./hooks";

/**
 * The end of the story, over the form: one finger of the red sleeve lifts the weight off the same owner who carried
 * it at the top of the page. It happens once, when the visitor gets here. Without numbers: what is lifted is the
 * work, not a sum anybody can promise. The sign with the visitor's name (children) stands in front.
 */
const SHOULDERS = "M76 340V212c0-20 14-32 32-32h80c18 0 32 12 32 32v128Z";
const WHO: Record<TradeId, ReactNode> = {
  hotel: <g transform="translate(-8 62) scale(.92)"><path className="k" transform="translate(-14 22)" d={SHOULDERS} fill="var(--mid)" /><Receptionist /></g>,
  dentist: <g transform="translate(-16 42) scale(.9)"><Dentist /></g>,
  garage: <g transform="translate(-22 80) scale(.88)"><path className="k" d={SHOULDERS} fill="var(--mid)" /><Mechanic /></g>,
  gym: <g transform="translate(-34 136) scale(.84)"><Lifter free /></g>,
};
/** Each weight hangs from the point that rests on the fingertip, which is 0,0. */
const LOAD: Record<TradeId, ReactNode> = {
  hotel: <g transform="rotate(6) scale(.9) translate(-134 -128)"><Cloche /></g>,
  dentist: <g transform="rotate(-6) scale(.72) translate(-130 -96)"><Tooth /></g>,
  garage: <g transform="rotate(4) scale(.56) translate(-180 -252)"><BigCar /></g>,
  gym: (
    <g transform="rotate(13) scale(.69) translate(-130 -138)">
      <path d="M14 126H246" stroke="var(--o)" strokeWidth="22" />
      <path d="M14 126H246" stroke="#fff" strokeWidth="6" />
      <Plates />
    </g>
  ),
};

export default function Lifted({ id, children }: { id: TradeId; children: ReactNode }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`tr-lift ${seen ? "is-up" : ""}`} aria-hidden="true">
      <div className="tr-lift-room">
        <svg className="gi" viewBox="0 0 390 300">
          <g className="tr-lift-who">{WHO[id]}</g>
          <g className="tr-lift-arm"><g transform="translate(228 122) rotate(134) scale(.47) translate(-74 -262)" dangerouslySetInnerHTML={{ __html: POINT }} /></g>
        </svg>
      </div>
      <svg className="gi tr-lift-load" viewBox="0 0 390 300"><g className="tr-lift-go"><g transform="translate(228 118)">{LOAD[id]}</g></g></svg>
      {children}
    </div>
  );
}
