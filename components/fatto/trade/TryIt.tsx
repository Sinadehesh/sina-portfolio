"use client";

import { useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import type { Said, Trade, tradeUi } from "@/lib/fatto-trades";
import { Arm } from "./Arm";
import { useSeen } from "./hooks";
import { Icon } from "./icons";

const WIDE = "(min-width: 900px)";
const watch = (tell: () => void) => {
  const media = window.matchMedia(WIDE);
  media.addEventListener("change", tell);
  return () => media.removeEventListener("change", tell);
};

/**
 * The example website itself, working inside a phone. On a wide screen the buttons change what the phone shows;
 * on a phone they open the example full screen, because a page inside a page is hard to scroll with a thumb.
 */
export default function TryIt({ copy, ui, picture }: { copy: Said<Trade["play"]>; ui: Said<(typeof tradeUi)["play"]>; picture: string }) {
  const wide = useSyncExternalStore(watch, () => window.matchMedia(WIDE).matches, () => false);
  const [page, setPage] = useState(0);
  /** The phone answers only after a tap on it, so scrolling past never gets caught inside. */
  const [awake, setAwake] = useState(false);
  const [used, setUsed] = useState(false);
  const [ready, setReady] = useState(false);
  const [ref, seen] = useSeen<HTMLDivElement>();
  const frame = useRef<HTMLIFrameElement>(null);
  const here = copy.picks[page].to;

  const wake = () => { setAwake(true); setUsed(true); };
  const pick = (i: number) => (e: MouseEvent) => {
    if (!wide || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (i !== page) setReady(false);
    setPage(i);
    wake();
  };

  return (
    <div ref={ref} className="tr-try">
      <div>
        <h2 id="try-heading" className="fp-title fp-h2">{copy.title}</h2>
        <p>{copy.lede}</p>
        <ul className="tr-picks">
          {copy.picks.map((p, i) => (
            <li key={p.to}>
              <a href={p.to} onClick={pick(i)} aria-current={wide && i === page ? "true" : undefined}><Icon name={p.icon} />{p.name}<Icon name="send" /></a>
            </li>
          ))}
        </ul>
        <p className="tr-try-note">{ui.note}</p>
        {wide && <a className="fp-link" href={here}>{ui.full}</a>}
      </div>
      <div className="tr-phone" onPointerLeave={(e) => { if (e.pointerType === "mouse") setAwake(false); }}>
        <div className="tr-glass">
          {!ready && <img src={picture} width="752" height="1444" alt={copy.alt} loading="lazy" />}
          {wide && <iframe key={here} ref={frame} src={here} title={copy.alt} loading="lazy" onLoad={() => setReady(true)} />}
        </div>
        {!wide && <a className="tr-wake" href={copy.picks[0].to} aria-label={copy.picks[0].name} />}
        {wide && !awake && <button type="button" className="tr-wake" aria-label={ui.tap} onClick={() => { wake(); frame.current?.focus(); }} />}
        <Arm className="tr-try-arm" gone={!seen || used} />
      </div>
    </div>
  );
}
