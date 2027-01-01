"use client";

import { useEffect, useRef, useState } from "react";
import type { Said, Trade, TradeId, tradeUi } from "@/lib/fatto-trades";
import Front from "./Front";
import { useTimers } from "./hooks";
import { Icon } from "./icons";

type Phase = "typing" | "ask" | "yes" | "done";
/** Which of the three words of the headline is happening now. */
const WORD: Record<Phase, number> = { typing: 0, ask: 1, yes: 1, done: 2 };

/**
 * The strongest thing Fatto! sells, in one picture: the message is written, the visitor taps YES, and the YES flies
 * up and turns the sign on their website. The next message turns it back, as often as they like.
 */
export default function MessageTool({ id, copy, ui }: {
  id: TradeId;
  copy: Said<Trade["chat"]>;
  ui: Said<(typeof tradeUi)["chat"]>;
}) {
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<Phase>("ask");
  const [started, setStarted] = useState(false);
  const { after, clear } = useTimers();
  /** The button on screen, YES or the next message: each press takes it away, so the next one takes over the focus. */
  const button = useRef<HTMLButtonElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const flyer = useRef<HTMLSpanElement>(null);
  const ask = copy.asks[round];
  const changed = (phase === "done") === (round === 0);

  useEffect(() => {
    if (started && (phase === "ask" || phase === "done")) button.current?.focus({ preventScroll: true });
  }, [started, phase]);

  const send = () => {
    const middle = (el: HTMLElement) => { const b = el.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStarted(true);
    if (still || !button.current || !board.current || !flyer.current) { setPhase("done"); return; }
    const [from, to, home] = [middle(button.current), middle(board.current), middle(flyer.current)];
    const at = (p: number[], more: string) => `translate(${p[0] - home[0]}px, ${p[1] - home[1]}px) ${more}`;
    flyer.current.animate(
      [{ transform: at(from, "scale(1)"), visibility: "visible" }, { transform: at(to, "rotate(-14deg) scale(1.5)"), visibility: "visible" }],
      { duration: 330, easing: "cubic-bezier(.5,0,.9,.6)" },
    );
    setPhase("yes");
    clear();
    after(320, () => setPhase("done"));
  };
  const next = () => {
    clear();
    setRound(1 - round);
    setPhase("typing");
    after(800, () => setPhase("ask"));
  };

  return (
    <div className={`tr-tool is-${phase} ${changed ? "is-changed" : ""}`}>
      <div className="tr-say-head">
        <h2 id="chat-heading" className={`fp-title fp-h2 ${started ? "is-live" : ""}`}>
          {ui.title.map((word, i) => <span key={word} className={i === WORD[phase] ? "is-now" : ""}>{word} </span>)}
        </h2>
        <p>{ui.lede}</p>
      </div>
      <div className="tr-front">
        <p className="tr-label">{ui.site}<b>{started && phase === "done" && <><Icon name="check" />{ui.fresh}</>}</b></p>
        <div className="tr-shop">
          <Front id={id} />
          <div ref={board} className="tr-board" aria-hidden="true">
            <div>
              {[copy.before, copy.after].map((state) => <p key={state}><span>{copy.label}</span><b className="fp-title">{state}</b></p>)}
            </div>
          </div>
        </div>
        <p className="sr-only" role="status">{`${copy.label}: ${changed ? copy.after : copy.before}`}</p>
      </div>
      <div className="tr-talk">
        <ol className="tr-chat" aria-live="polite">
          <li key={`say-${round}`} className="is-mine">{ask.say}</li>
          {phase === "typing" ? <li className="tr-dots" aria-hidden="true"><i /><i /><i /></li> : <li key={`ask-${round}`}>{ask.confirm}</li>}
          {(phase === "yes" || phase === "done") && <li className="is-mine">{ui.yes}</li>}
          {phase === "done" && <li className="tr-fatto"><b className="fp-title">Fatto!</b>{ui.done && <span>{ui.done}</span>}</li>}
        </ol>
        {phase === "ask" && <button ref={button} type="button" className="fp-btn tr-yes" onClick={send}>{ui.yes}</button>}
        {phase === "done" && <button ref={button} type="button" className="tr-next" onClick={next}>{copy.asks[1 - round].say}<Icon name="send" /></button>}
      </div>
      <span ref={flyer} className="tr-flyer" aria-hidden="true">{ui.yes}</span>
    </div>
  );
}
