import type { Metadata, Viewport } from "next";
import { fredoka } from "../font";
import { Mark } from "./Arm";
import Sentence from "./first/Sentence";
import Street from "./first/Street";
import YearRace from "./first/YearRace";
import "../fatto.css";
import "./trade.css";
import "./first/street.css";
import "./first/sentence.css";
import "./first/race.css";
import type { FattoLang } from "@/lib/fatto";
import { hub, hubPath, say, tradeDraft, trades, tradeUi } from "@/lib/fatto-trades";

/** Three ideas for the same screen, until Sina has picked one. The plain address shows the first. */
export const ideas = ["a", "b", "c"] as const;
export type Idea = (typeof ideas)[number];

export const hubViewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export function hubMetadata(lang: FattoLang): Metadata {
  const { title, description } = say(hub, lang);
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
      images: [{ url: "/images/fatto-og.jpg", width: 1200, height: 630, alt: "Fatto!" }],
    },
  };
}

/** Where a visitor picks their trade. */
export default function HubPage({ lang, idea = "a" }: { lang: FattoLang; idea?: Idea }) {
  const copy = say(hub, lang);
  const ui = say(tradeUi, lang);
  const other: FattoLang = lang === "it" ? "en" : "it";
  const doors = [
    { id: "bar" as const, path: copy.bars.path },
    ...(["dentist", "garage", "gym", "hotel"] as const).map((id) => ({ id, path: trades[id].path[lang] })),
  ];
  return (
    <div lang={lang} className={`fatto fp tr tr-hub tr-bar ${fredoka.variable}`}>
      {tradeDraft && (
        <p className="tr-note">
          {ui.draft} {ideas.map((i) => <a key={i} href={`${hubPath[lang]}/${i}`} aria-current={i === idea ? "page" : undefined}>{i.toUpperCase()}</a>)}
        </p>
      )}
      <div className="fp-bar">
        <nav className="fp-wrap ft-nav" aria-label="Fatto!">
          <a href={hubPath[lang]}><Mark /></a>
          <a href={`${hubPath[other]}/${idea}`} hrefLang={other} lang={other} aria-label={lang === "it" ? "English" : "Italiano"} className="ft-lang">{other.toUpperCase()}</a>
        </nav>
      </div>
      {idea === "a" && <Street doors={doors} copy={copy.street} />}
      {idea === "b" && <Sentence doors={doors} copy={copy.sentence} />}
      {idea === "c" && <YearRace doors={doors} copy={copy.race} lang={lang} />}
    </div>
  );
}
