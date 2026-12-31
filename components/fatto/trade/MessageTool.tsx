"use client";

import { useState } from "react";
import type { Said, Trade, tradeUi } from "@/lib/fatto-trades";
import { Arm } from "./Arm";
import { useSeen, useTimers } from "./hooks";
import { Icon, type IconName } from "./icons";

type Phase = "pick" | "typing" | "ask" | "yes" | "done";
/** Which of the three words of the headline is happening now. */
const WORD: Record<Phase, number> = { pick: 0, typing: 0, ask: 1, yes: 1, done: 2 };

/** The strongest thing Fatto! sells: text it, answer yes, and the website has changed. The headline keeps the place. */
export default function MessageTool({ copy, ui, name, icon }: {
  copy: Said<Trade["chat"]>;
  ui: Said<(typeof tradeUi)["chat"]>;
  name: string;
  icon: IconName;
}) {
  const [ask, setAsk] = useState(0);
  const [phase, setPhase] = useState<Phase>("pick");
  const [done, setDone] = useState<number[]>([]);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const { after, clear } = useTimers();
  const current = copy.asks[ask];
  const started = phase !== "pick" || done.length > 0;

  const send = (i: number) => {
    clear();
    setAsk(i);
    setPhase("typing");
    after(1000, () => setPhase("ask"));
  };
  const yes = () => {
    setPhase("yes");
    after(650, () => {
      setPhase("done");
      setDone((d) => [...d.filter((x) => x !== ask), ask]);
    });
  };

  return (
    <div ref={ref} className={`tr-tool is-${phase}`}>
      <div className="tr-say-head">
        <h2 id="chat-heading" className={`fp-title fp-h2 ${started ? "is-live" : ""}`}>
          {ui.title.map((word, i) => <span key={word} className={i === WORD[phase] ? "is-now" : ""}>{word} </span>)}
        </h2>
        <p>{ui.lede}</p>
      </div>
      <div className="tr-handy">
        <p className="tr-label">{ui.phone}</p>
        {phase === "pick" ? (
          <ul className="tr-chat tr-drafts">
            {copy.asks.map((a, i) => (
              <li key={a.say}>
                <button type="button" onClick={() => send(i)}>{a.say}<Icon name={done.includes(i) ? "check" : "send"} /></button>
                {i === 0 && <Arm className="tr-draft-arm" gone={!seen || started} />}
              </li>
            ))}
          </ul>
        ) : (
          <ol className="tr-chat" aria-live="polite">
            <li className="is-mine">{current.say}</li>
            {phase === "typing" ? <li className="tr-dots" aria-hidden="true"><i /><i /><i /></li> : <li>{current.confirm}</li>}
            {(phase === "yes" || phase === "done") && <li className="is-mine">{ui.yes}</li>}
          </ol>
        )}
        <div className="tr-reply">
          {phase === "pick" && <p>{ui.empty}</p>}
          {phase === "ask" && <button type="button" className="fp-btn" onClick={yes}>{ui.yes}</button>}
          {phase === "done" && <button type="button" className="fp-link" onClick={() => setPhase("pick")}>{ui.another}</button>}
        </div>
      </div>
      <span className="tr-wire" aria-hidden="true"><i /></span>
      <div className="tr-site">
        <p className="tr-label">{ui.site}<b role="status">{phase === "done" ? <><Icon name="check" />{ui.fresh}</> : ""}</b></p>
        <p className="fp-title"><Icon name={icon} />{name}</p>
        <dl>
          {copy.rows.map((row, r) => {
            const i = done.filter((d) => copy.asks[d].row === r).pop();
            const value = i === undefined ? row.value : copy.asks[i].value;
            return (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd key={value} className={i === undefined ? "" : "is-new"}>{value}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
