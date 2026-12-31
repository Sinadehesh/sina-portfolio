"use client";

import { useState } from "react";
import type { Said, visitBoard } from "@/lib/fatto-trades";
import { Arm } from "./Arm";
import { useSeen, useTimers } from "./hooks";
import { Icon } from "./icons";

/* Visits a week over the last four weeks. Row 2 is the one who is about to quit. */
const VISITS = [[2, 2, 3, 2], [3, 2, 2, 3], [2, 2, 0, 0], [1, 2, 2, 1], [3, 3, 2, 3]];
const MISSING = 2;

/** Gyms: who came in the last four weeks. One row goes quiet; one message brings that person back. */
export default function VisitBoard({ copy }: { copy: Said<typeof visitBoard> }) {
  const [step, setStep] = useState<"quiet" | "sent" | "back">("quiet");
  const [ref, seen] = useSeen<HTMLDivElement>();
  const { after, clear } = useTimers();
  const back = step === "back";
  const send = () => { setStep("sent"); after(1500, () => setStep("back")); };
  return (
    <div ref={ref} className="tr-class tr-quiet">
      <div className="tr-room">
        <table>
          <thead><tr><th scope="col">{copy.week}</th>{[1, 2, 3, 4].map((w) => <th key={w} scope="col">{w}</th>)}</tr></thead>
          <tbody>
            {VISITS.map((weeks, row) => {
              const quiet = row === MISSING;
              return (
                <tr key={row} className={quiet ? (back ? "is-back" : "is-quiet") : ""}>
                  <th scope="row">{copy.names[row]}</th>
                  {weeks.map((n, w) => {
                    if (quiet && !back && w > 1) return w === 2 ? <td key={w} colSpan={2} className="tr-flag"><span>{copy.flag}</span></td> : null;
                    const visits = quiet && back && w === 3 ? 1 : n;
                    return (
                      <td key={w}>
                        <span className="sr-only">{visits}</span>
                        <span aria-hidden="true" className="tr-visits">{Array.from({ length: visits }, (_, i) => <i key={i}><Icon name="check" /></i>)}</span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="tr-handy">
        <p className="tr-label">{copy.phone}</p>
        <div className="tr-chat" aria-live="polite">
          <p className="is-mine">{copy.message}</p>
          {step === "sent" && <p className="tr-soft">{copy.waiting}</p>}
          {back && <p>{copy.yes}</p>}
          {back && <p className="fp-title tr-full">{copy.back}</p>}
        </div>
        <div className="tr-reply">
          {step === "quiet" && <button type="button" className="fp-btn" onClick={send}>{copy.send}</button>}
          {back && <button type="button" className="fp-link" onClick={() => { clear(); setStep("quiet"); }}>{copy.again}</button>}
          <Arm className="tr-class-arm" gone={!seen || step !== "quiet"} />
        </div>
      </div>
      <p className="tr-fine">{copy.note}</p>
    </div>
  );
}
