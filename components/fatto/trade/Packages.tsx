"use client";

import { useState, type CSSProperties } from "react";
import { fattoEuro, type FattoLang } from "@/lib/fatto";
import type { Said, Trade, tradeUi } from "@/lib/fatto-trades";
import { Icon } from "./icons";

/** Three packages, one open at a time, so there is only ever one list to read. Names and prices never hide. */
export default function Packages({ copy, prices, extra, ui, todo, lang }: {
  copy: Said<Trade["packs"]>;
  prices: readonly { setup: number; monthly: number }[];
  /** One more line under each price (hotels: how many direct nights cover it). */
  extra?: string[];
  ui: Said<(typeof tradeUi)["packs"]>;
  /** Shown on what isn't built yet, while the page is a draft. */
  todo: string | null;
  lang: FattoLang;
}) {
  const [open, setOpen] = useState(1);
  return (
    <ol className="tr-packs">
      {copy.map((p, i) => (
        <li key={p.name} className={open === i ? "is-open" : ""}>
          <h3>
            <button type="button" aria-expanded={open === i} aria-controls={`pack-${i}`} onClick={() => setOpen(i)}>
              <span className="fp-title">{p.name}</span>
              <span className="tr-prices">
                <span><b className="fp-title">{fattoEuro(prices[i].setup, lang)}</b> {ui.setup}</span>
                <span><b className="fp-title">+ {fattoEuro(prices[i].monthly, lang)}</b> {ui.monthly}</span>
              </span>
              {extra && <span className="tr-extra">{extra[i]}</span>}
              <span className="tr-peek" aria-hidden="true">{p.items.map((item) => <span key={item.name} className="tr-tile"><Icon name={item.icon} /></span>)}</span>
              <span className="tr-more">{ui.open}</span>
            </button>
          </h3>
          <div className="tr-inside" id={`pack-${i}`} inert={open !== i}>
            <div>
              <p className="tr-when">{p.when}</p>
              {i > 0 && <p className="tr-plus">{ui.plus}</p>}
              <ul>
                {p.items.map((item, k) => (
                  <li key={item.name} style={{ "--k": k } as CSSProperties}>
                    <span className="tr-tile"><Icon name={item.icon} /></span>
                    <span><strong>{item.name}</strong> {item.detail}{item.to && <> <a href={item.to} aria-label={`${ui.trial}: ${item.name}`}>{ui.trial}</a></>}{item.todo && todo && <> <em>{todo}</em></>}</span>
                  </li>
                ))}
              </ul>
              <a href="#demo" data-package={p.name} className="fp-btn" aria-label={`${ui.choose}: ${p.name}`}>{ui.choose}</a>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
