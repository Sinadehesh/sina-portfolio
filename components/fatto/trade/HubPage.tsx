import type { Metadata, Viewport } from "next";
import { fredoka } from "../font";
import { Mark } from "./Arm";
import Street from "./Street";
import Turn from "./Turn";
import "../fatto.css";
import "./trade.css";
import "./giants.css";
import "./street.css";
import "./turn.css";
import type { FattoLang } from "@/lib/fatto";
import { hub, hubPath, say, tradeDraft, trades, tradeUi } from "@/lib/fatto-trades";

export const hubViewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export function hubMetadata(lang: FattoLang): Metadata {
  const { title, description, street } = say(hub, lang);
  return {
    title,
    description,
    ...(tradeDraft ? { robots: { index: false, follow: false } } : {}),
    alternates: { canonical: hubPath[lang], languages: { en: hubPath.en, it: hubPath.it, "x-default": hubPath.en } },
    openGraph: {
      title,
      description,
      url: hubPath[lang],
      locale: lang === "it" ? "it_IT" : "en_US",
      images: [{ url: `/images/fatto/share/street-${lang}.jpg`, width: 1200, height: 630, alt: `Fatto! ${street.h1}` }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Where a visitor picks their trade: a street with five shops (no clock, no hand as a control). */
export default function HubPage({ lang }: { lang: FattoLang }) {
  const copy = say(hub, lang);
  const other: FattoLang = lang === "it" ? "en" : "it";
  const doors = [
    { id: "bar" as const, path: copy.barPath },
    ...(["dentist", "garage", "gym", "hotel"] as const).map((id) => ({ id, path: trades[id].path[lang] })),
  ];
  return (
    <div lang={lang} className={`fatto fp tr tr-hub tr-bar ${fredoka.variable}`}>
      <Turn />
      {tradeDraft && <p className="tr-note">{say(tradeUi.draft, lang)}</p>}
      <div className="fp-bar">
        <nav className="fp-wrap ft-nav" aria-label="Fatto!">
          <a href={hubPath[lang]}><Mark /></a>
          <a href={hubPath[other]} hrefLang={other} lang={other} aria-label={lang === "it" ? "English" : "Italiano"} className="ft-lang">{other.toUpperCase()}</a>
        </nav>
      </div>
      <Street doors={doors} copy={copy.street} />
    </div>
  );
}
