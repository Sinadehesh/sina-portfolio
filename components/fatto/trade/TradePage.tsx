import type { Metadata, Viewport } from "next";
import JsonLd from "@/components/seo/JsonLd";
import DemoForm, { WhatsAppLink } from "../DemoForm";
import { fredoka } from "../font";
import { Mark } from "./Arm";
import CarYear from "./CarYear";
import EmptyChairs from "./EmptyChairs";
import Lifted from "./Lifted";
import MapChoice from "./MapChoice";
import MessageTool from "./MessageTool";
import NextCheck from "./NextCheck";
import Packages from "./Packages";
import ServiceRoad from "./ServiceRoad";
import SevenDays from "./SevenDays";
import Sign from "./Sign";
import TryIt from "./TryIt";
import Turn from "./Turn";
import VisitCard from "./VisitCard";
import WhoStays from "./WhoStays";
import YearBill from "./YearBill";
import "../fatto.css";
import "./trade.css";
import "./giants.css";
import "./load.css";
import "./front.css";
import "./turn.css";
import { personalInfo } from "@/lib/content";
import { fatto, fattoIt, fattoLimits, fattoPaths, fattoWhatsApp, type FattoLang } from "@/lib/fatto";
import { aYear, carYear, emptyChairs, hubPath, nextCheck, nightCover, nightSaved, say, serviceRoad, tradeDraft, tradePrices, trades, tradeUi, visitCard, whoStays, yearBill, type TradeId } from "@/lib/fatto-trades";
import { packageOffer } from "@/lib/fatto-offer";
import { absoluteUrl, breadcrumbNode, faqPageNode, PERSON_ID } from "@/lib/schema";

export const tradeViewport = (id: TradeId): Viewport => ({ themeColor: trades[id].theme, colorScheme: "light" });

export function tradeMetadata(id: TradeId, lang: FattoLang): Metadata {
  const { path, title, description, hero } = say(trades[id], lang);
  return {
    title,
    description,
    ...(tradeDraft ? { robots: { index: false, follow: false } } : {}),
    alternates: {
      canonical: path,
      languages: { en: trades[id].path.en, it: trades[id].path.it, "x-default": trades[id].path.en },
    },
    openGraph: {
      title,
      description,
      url: path,
      locale: lang === "it" ? "it_IT" : "en_US",
      images: [{ url: `/images/fatto/share/${id}-${lang}.jpg`, width: 1200, height: 630, alt: `Fatto! ${hero.title.join(" ")}` }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Every page opens with what the problem costs in a year, in euros, readable in one glance. */
function Lead({ id, lang }: { id: TradeId; lang: FattoLang }) {
  const shared = { lang, plate: say(aYear, lang) };
  if (id === "hotel") return <YearBill copy={say(yearBill, lang)} {...shared} />;
  if (id === "gym") return <WhoStays copy={say(whoStays, lang)} {...shared} />;
  if (id === "dentist") return <EmptyChairs copy={say(emptyChairs, lang)} {...shared} />;
  return <CarYear copy={say(carYear, lang)} {...shared} />;
}

/** How it works, in the one graphic that only this trade has. */
function Scene({ id, lang }: { id: TradeId; lang: FattoLang }) {
  if (id === "dentist") return <NextCheck copy={say(nextCheck, lang)} lang={lang} />;
  if (id === "garage") return <ServiceRoad copy={say(serviceRoad, lang)} />;
  if (id === "gym") return <VisitCard copy={say(visitCard, lang)} />;
  return null;
}

export default function TradePage({ id, lang }: { id: TradeId; lang: FattoLang }) {
  const it = lang === "it";
  const copy = say(trades[id], lang);
  const ui = say(tradeUi, lang);
  const base = it ? fattoIt : fatto;
  const other: FattoLang = it ? "en" : "it";
  const otherPath = trades[id].path[other];
  const otherLabel = it ? "English" : "Italiano";
  // Hotels: how many nights must move to the hotel's own website to pay for each package in the first year.
  const nights = id === "hotel"
    ? tradePrices.map((p) => say(nightCover, lang).replace("{n}", String(Math.ceil((p.monthly + p.setup / 12) / nightSaved))))
    : undefined;
  return (
    <div id="top" lang={lang} className={`fatto fp tr tr-${id} ${fredoka.variable}`}>
      <JsonLd
        nodes={[
          {
            "@type": "WebPage",
            "@id": absoluteUrl(copy.path),
            url: absoluteUrl(copy.path),
            name: copy.title,
            description: copy.description,
            inLanguage: lang,
            about: { "@id": absoluteUrl(`${copy.path}#service`) },
            author: { "@id": PERSON_ID },
          },
          {
            "@type": "Service",
            "@id": absoluteUrl(`${copy.path}#service`),
            name: copy.title,
            serviceType: it ? "Marketing locale" : "Local marketing",
            description: copy.description,
            provider: { "@type": "Organization", "@id": absoluteUrl(`${fattoPaths.en}#organization`), name: "Fatto!", url: absoluteUrl(fattoPaths.en), founder: { "@id": PERSON_ID } },
            areaServed: { "@type": "Country", name: "Italy" },
            audience: { "@type": "BusinessAudience", audienceType: copy.short },
            offers: copy.packs.map((p, i) => packageOffer({
              name: p.name,
              description: [i > 0 && ui.packs.plus, p.items.map((item) => item.name).join(", ")].filter(Boolean).join(" "),
              path: copy.path,
              prices: tradePrices[i],
              words: ui.packs,
            })),
          },
          faqPageNode(copy.faqs, copy.path),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Fatto!", path: fattoPaths[lang] },
            { name: copy.short, path: copy.path },
          ]),
        ]}
      />
      <Turn />
      {tradeDraft && <p className="tr-note">{ui.draft}</p>}
      <div className="fp-bar">
        <nav className="fp-wrap ft-nav" aria-label="Fatto!">
          <a href="#top"><Mark /></a>
          <a className="ft-wide" href="#how">{ui.nav.how}</a>
          <a href="#price">{ui.nav.price}</a>
          <a href={otherPath} hrefLang={other} lang={other} aria-label={otherLabel} className="ft-lang">{other.toUpperCase()}</a>
          <a href="#demo" className="fp-btn">{ui.ctaShort}</a>
        </nav>
      </div>

      <header className="tr-hero" id="opening">
        <div className="tr-pitch">
          <div className="tr-ask-line">
            <p className="tr-kicker">{copy.kicker}</p>
            <h1 className="fp-title"><span>{copy.hero.title[0]}</span> <span>{copy.hero.title[1]}</span></h1>
          </div>
          <div className="tr-offer">
            <p>{copy.hero.lede}</p>
            <div className="ft-actions">
              {fattoWhatsApp
                ? <WhatsAppLink number={fattoWhatsApp} intro={copy.form.intro} label={ui.cta} />
                : <a className="fp-btn ft-primary" href="#demo">{ui.ctaShort}</a>}
              {fattoWhatsApp && <a href="#demo" data-channel="mail" className="fp-link">{ui.mail}</a>}
            </div>
            <p className="tr-free">{ui.free}</p>
          </div>
        </div>
        <Lead id={id} lang={lang} />
      </header>

      {copy.scene && (
        <section id="how" aria-labelledby="scene-heading" className="tr-stage tr-deep">
          <div className="fp-wrap">
            <div className="tr-head">
              <h2 id="scene-heading" className="fp-title fp-h2">{copy.scene.title}</h2>
              <p>{copy.scene.lede}</p>
            </div>
            <Scene id={id} lang={lang} />
          </div>
        </section>
      )}

      <section id={copy.scene ? undefined : "how"} aria-labelledby="map-heading" className={`tr-stage tr-mapstage ${copy.scene ? "tr-white" : "tr-deep"}`}>
        <div className="fp-wrap">
          <div>
            <h2 id="map-heading" className="fp-title fp-h2">{copy.map.title}</h2>
            <p>{copy.map.lede}</p>
          </div>
          <MapChoice icon={copy.icon} copy={copy.map} ui={ui.map} />
        </div>
      </section>

      <section id="try" aria-labelledby="try-heading" className={`tr-stage tr-play ${copy.scene ? "tr-top" : "tr-white"}`}>
        <div className="fp-wrap">
          <TryIt copy={copy.play} ui={ui.play} picture={`/images/fatto/esempi/${id}-${lang}.webp`} />
        </div>
      </section>

      <section aria-labelledby="chat-heading" className="tr-stage tr-pale">
        <div className="fp-wrap">
          <MessageTool id={id} copy={copy.chat} ui={ui.chat} />
        </div>
      </section>

      <section aria-labelledby="week-heading" className="tr-stage tr-top tr-days">
        <div className="fp-wrap">
          <SevenDays copy={copy.week} ui={ui.week} icon={copy.icon}>
            <h2 id="week-heading" className="fp-title fp-h2">{ui.week.title}</h2>
            <p>{ui.week.lede}</p>
          </SevenDays>
        </div>
      </section>

      <section id="price" aria-labelledby="price-heading" className="tr-stage tr-white">
        <div className="fp-wrap">
          <div className="tr-head">
            <h2 id="price-heading" className="fp-title fp-h2">{ui.packs.title}</h2>
            <p>{ui.packs.lede}</p>
          </div>
          <Packages copy={copy.packs} prices={tradePrices} extra={nights} ui={ui.packs} lang={lang} />
          <p className="tr-small">{copy.packsNote}</p>
          <p className="tr-small">{ui.packs.care} {ui.packs.extras}</p>
        </div>
      </section>

      <section aria-labelledby="proof-heading" className="tr-stage tr-pale tr-proof">
        <div className="fp-wrap">
          <img src="/images/work/turkish-bar-mobile.webp" width="624" height="1280" alt={ui.proof.alt} loading="lazy" />
          <div>
            <h2 id="proof-heading" className="fp-title fp-h2">{copy.first}</h2>
            <p>{ui.proof.body}</p>
            <a className="fp-link" href={ui.proof.href}>{ui.proof.link}</a>
          </div>
        </div>
      </section>

      <section id="demo" aria-labelledby="demo-heading" className="tr-stage tr-deep tr-demo">
        <div className="fp-wrap ft-grid ft-demo">
          <div>
            <h2 id="demo-heading" className="fp-title fp-h2">{ui.formTitle}</h2>
            <p>{ui.formLede}</p>
          </div>
          <div className="ft-compose-wrap">
            <Lifted id={id}><Sign empty={copy.week.name} icon={copy.icon} /></Lifted>
            <DemoForm copy={{ ...base.form, ...copy.form, venue: ui.formName, chat: ui.formButton, noteWhatsApp: ui.formNote }} email={personalInfo.email} whatsapp={fattoWhatsApp} />
          </div>
          <div className="ft-owner">
            <img src="/images/portrait.jpg" width="512" height="640" alt={base.about.alt} loading="lazy" />
            <p><strong>{base.about.title}</strong> {base.about.body}
              {fattoLimits && (it ? ` Seguo al massimo ${fattoLimits.places} nuovi clienti al mese.` : ` I take on up to ${fattoLimits.places} new clients a month.`)}</p>
          </div>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-heading" className="tr-stage tr-white">
        <div className="fp-wrap">
          <h2 id="faq-heading" className="fp-title fp-h2">{ui.faq}</h2>
          <div className="tr-faq">
            {copy.faqs.map((f) => (
              <details key={f.question} className="fp-details">
                <summary>
                  <h3>{f.question}</h3>
                  <span aria-hidden="true" className="fp-plus">+</span>
                </summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="tr-foot">
        <p className="fp-wrap">
          <a href={hubPath[lang]} className="fp-link">{ui.hub}</a>
          <a href="https://sinadehesh.com/" className="fp-link">{ui.by}</a>
          <a href={otherPath} hrefLang={other} lang={other} className="fp-link">{otherLabel}</a>
        </p>
      </footer>
    </div>
  );
}
