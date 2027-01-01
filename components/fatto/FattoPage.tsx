import type { Metadata, Viewport } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { OK_HAND, RUN_HAND, THUMB_HAND, TAP_HAND } from "./art";
import CustomerTrial from "./CustomerTrial";
import { fredoka } from "./font";
import PhonePreview from "./PhonePreview";
import "./fatto.css";
import DemoForm, { WhatsAppLink } from "./DemoForm";
import { FattoMark, FattoOpening, Hand } from "./Logo";
import Turn from "./trade/Turn";
import "./trade/turn.css";
import { getCaseStudy, personalInfo } from "@/lib/content";
import type { FaqItem } from "@/lib/faq";
import { fattoEuro, fattoExample, fattoLimits, fattoPackages, fattoPaths, fattoWhatsApp, type FattoCopy } from "@/lib/fatto";
import { absoluteUrl, breadcrumbNode, caseStudyPath, faqPageNode, PERSON_ID } from "@/lib/schema";
import { packageOffer } from "@/lib/fatto-offer";
import { hubPath } from "@/lib/fatto-trades";

/** The logo on yellow, for link previews (1200 × 630). */
const OG_IMAGE = "/images/fatto-og.jpg";
const HANDS = [
  { art: RUN_HAND, viewBox: "-40 0 300 300" },
  { art: TAP_HAND, viewBox: "0 -12 220 285" },
  { art: OK_HAND, viewBox: "35 0 335 480" },
  { art: THUMB_HAND, viewBox: "40 10 280 260" },
];
const AREAS = ["Torino", "Milano", "Italy"];
/** One organization for both languages, defined at the English URL. */
const ORG_ID = absoluteUrl(`${fattoPaths.en}#organization`);

/** The phone browser's own bar takes the page's yellow. */
export const fattoViewport: Viewport = { themeColor: "#ffd100", colorScheme: "light" };

/** Metadata for one language version, with hreflang links to both. */
export function fattoMetadata(copy: FattoCopy): Metadata {
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: copy.path,
      languages: { en: fattoPaths.en, it: fattoPaths.it, "x-default": fattoPaths.en },
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: copy.path,
      locale: copy.lang === "it" ? "it_IT" : "en_US",
      alternateLocale: copy.lang === "it" ? ["en_US"] : ["it_IT"],
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: copy.name }],
    },
  };
}

export default function FattoPage({ copy, faqs }: { copy: FattoCopy; faqs: FaqItem[] }) {
  const { path } = copy;
  const example = getCaseStudy(fattoExample);
  const serviceId = absoluteUrl(`${path}#service`);
  const places = AREAS.map((name) => ({ "@type": "Place" as const, name }));

  const it = copy.lang === "it";
  const first = fattoPackages[0];
  const euro = (amount: number) => fattoEuro(amount, copy.lang);
  const preview = it
    ? (fattoLimits ? `Mandami il menu o gli orari. Ti preparo una demo gratis entro ${fattoLimits.demoHours} ore.` : "Demo gratis. Poi decidi tu.")
    : (fattoLimits ? `Send your menu or opening hours. Try your own free demo within ${fattoLimits.demoHours} hours.` : "Try a free demo before you decide.");
  const prices = it ? "Prezzi" : "Pricing";
  const exampleLink = it ? "Esempio" : "Example";
  const how = it ? "Prova Fatto!" : "Try Fatto!";
  const cta = fattoWhatsApp ? (
    <WhatsAppLink number={fattoWhatsApp} intro={copy.form.intro} label={copy.cta} />
  ) : (
    <a className="fp-btn fp-btn-ink ft-primary" href="#demo">
      {copy.ctaShort} <span aria-hidden="true">→</span>
    </a>
  );

  return (
    <div id="top" lang={copy.lang} className={`fatto fp ${fredoka.variable}`}>
      <JsonLd
        nodes={[
          {
            "@type": "WebPage",
            "@id": absoluteUrl(path),
            url: absoluteUrl(path),
            name: copy.title,
            description: copy.description,
            inLanguage: copy.lang,
            about: { "@id": serviceId },
            author: { "@id": PERSON_ID },
          },
          {
            "@type": "Organization",
            "@id": ORG_ID,
            name: copy.name,
            alternateName: "Lo Zio del Marketing",
            url: absoluteUrl(fattoPaths.en),
            founder: { "@id": PERSON_ID },
            areaServed: places,
            ...(copy.lang === "en" ? { description: copy.lede } : {}),
          },
          {
            "@type": "Service",
            "@id": serviceId,
            name: copy.title,
            serviceType: copy.lang === "it" ? "Marketing locale" : "Local marketing",
            description: copy.description,
            provider: { "@id": ORG_ID },
            areaServed: places,
            audience: {
              "@type": "BusinessAudience",
              audienceType: copy.lang === "it" ? "Bar, ristoranti e negozi" : "Bars, restaurants and shops",
            },
            offers: copy.pricing.packages.map((p, i) => packageOffer({
              name: p.name,
              description: [p.plus, p.items.map((item) => item.name).join(", ")].filter(Boolean).join(" "),
              path,
              prices: fattoPackages[i],
              words: copy.pricing,
            })),
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: copy.offersTitle,
              itemListElement: copy.offers.map((o) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: o.name, description: `${o.what} ${o.why}` },
              })),
            },
            ...(example ? { subjectOf: { "@id": absoluteUrl(`${caseStudyPath(example.slug)}#work`) } } : {}),
          },
          faqPageNode(faqs, path),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: copy.name, path },
          ]),
        ]}
      />

      <Turn />
      <div className="fp-bar">
        <nav className="fp-wrap ft-nav" aria-label="Fatto!">
          <a href="#top"><FattoMark className="ft-logo" /></a>
          <a className="ft-wide" href="#how">{how}</a>
          <a className="ft-wide" href="#example">{exampleLink}</a>
          <a href="#price">{prices}</a>
          <a href={copy.other.path} hrefLang={copy.other.lang} lang={copy.other.lang} aria-label={copy.other.label} className="ft-lang">
            {copy.other.lang.toUpperCase()}
          </a>
          <a href="#demo" className="fp-btn fp-btn-ink">{copy.ctaShort}</a>
        </nav>
      </div>

      <header id="opening" className="ft-opens">
        <div className="fp-counter ft-curtain">
          <FattoOpening className="ft-opening" />
          <button type="button" className="ft-replay ft-js" aria-label={it ? "Rivedi l’animazione" : "Replay animation"}>
            <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11a9 9 0 1 1 2.4 7M3 4v7h7"/>
            </svg>
          </button>
        </div>
        <div className="fp-ink">
          <div className="fp-wrap ft-hero ft-pitch">
            <div>
              <p className="ft-kicker">{it ? "Marketing locale · Torino" : "Local marketing · Torino"}</p>
              <h1 className="fp-title">
                {(["local", "photo", "maps"] as const).map((variant) => {
                  const lines = variant === "maps" ? copy.hero.mapsTitle : variant === "photo" ? copy.hero.photoTitle : copy.hero.title;
                  return (
                    <span key={variant} className={"ft-" + variant}>
                      {lines[0]}{" "}<span className="ft-stroke">{lines[1]}
                        <svg aria-hidden="true" viewBox="0 0 390 20" preserveAspectRatio="none">
                          <path d="M5 15Q147 -4 382 10Q262 7 125 17" pathLength="1" stroke="#f34750" strokeWidth="7" strokeLinecap="round" fill="none" />
                        </svg>
                      </span>
                    </span>
                  );
                })}
              </h1>
              <a className="ft-try-link" href="#how">{it ? "Provalo come cliente" : "Try it as a customer"} <span aria-hidden="true">↓</span></a>
            </div>
            <div className="ft-hero-offer">
              <p className="ft-lede">{copy.hero.lede}</p>
              <p className="ft-free">{preview}</p>
              <div className="ft-actions">
                {cta}
                {fattoWhatsApp && <a href="#demo" data-channel="mail" className="fp-link">{it ? "Via email" : "By email"}</a>}
              </div>
              <p className="ft-from">
                <a href="#price">{it ? "Da " : "From "}{euro(first.setup)} {it ? "una tantum" : "setup"} + {euro(first.monthly)}{it ? "/mese" : "/mo"}</a>
              </p>
            </div>
          </div>
        </div>
      </header>

      <section id="how" className="ft-how" aria-labelledby="how-heading">
        <div className="fp-wrap fp-pad">
          <p className="ft-kicker">{how}</p>
          <h2 id="how-heading" className="fp-title fp-h2">{it ? "Cosa vuoi migliorare?" : "What would you like to improve?"}</h2>
          <p className="ft-others">
            {it ? "Hotel, palestra, officina o dentista?" : "Hotel, gym, garage or dentist?"}{" "}
            <a href={hubPath[copy.lang]} className="fp-link">{it ? "La tua pagina è qui" : "Your page is here"}</a>
          </p>
          <CustomerTrial
            lang={copy.lang}
            packages={copy.pricing.packages.map((plan, i) => ({
              title: plan.name,
              price: euro(fattoPackages[i].setup) + " " + copy.pricing.setup + " + " + euro(fattoPackages[i].monthly) + " " + copy.pricing.monthly,
            }))}
            whatsapp={fattoWhatsApp}
            hands={HANDS.map(({ art, viewBox }) => <Hand key={viewBox} art={art} viewBox={viewBox} className="ft-mascot" />)}
          />
        </div>
      </section>

      {example?.url && (
        <section id="example" aria-labelledby="example-heading" className="ft-case">
          <div className="fp-wrap ft-grid fp-pad">
            <div>
              <p className="ft-kicker">{copy.example.eyebrow}</p>
              <h2 className="fp-title fp-h2" id="example-heading">{copy.example.title}</h2>
              <p>{copy.example.lede}</p>
              {example.cover && (
                <p className="ft-result">
                  <strong className="fp-title">{it ? example.cover.metric.replaceAll(",", ".") : example.cover.metric}</strong>
                  {it ? "visualizzazioni della scheda su Google Maps dopo la correzione del nome. Il dato misura la visibilità della scheda." : "views of the Google Maps listing after the name correction. This measures listing visibility."}
                </p>
              )}
              <div className="ft-actions">
                <a className="fp-link" href={copy.example.casePath}>{copy.example.caseLink}</a>
                <a className="fp-link" href={example.url} target="_blank" rel="noopener noreferrer">{copy.example.siteLink}</a>
              </div>
            </div>
            <div className="ft-stage" data-animate="">
              <div className="ft-dots" aria-hidden="true" />
              <div className="ft-slip" aria-hidden="true">
                <span>Turkish Bar</span><b>MENU</b>
                <p>Caffè <i>1,20</i></p><p>Deca <i>1,40</i></p><p>Cappuccino <i>1,50</i></p>
                <span>TORINO</span>
              </div>
              <svg className="ft-arrow" aria-hidden="true" viewBox="0 0 150 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 90Q22 10 69 22C92 28 75 58 60 51S73 9 138 22M120 4L141 23L117 39" />
              </svg>
              <svg className="ft-rays" aria-hidden="true" viewBox="0 0 80 82" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
                <path d="M9 36 22 5M31 49 67 22M40 68 74 65" />
              </svg>
              <Hand art={OK_HAND} viewBox="35 0 335 480" className="ft-hand" />
              <PhonePreview
                url={example.url} label={copy.example.siteLink}
                screens={[
                  { ...copy.example.phones[1], label: it ? "Recensioni" : "Reviews" },
                  { ...copy.example.phones[0], label: "Menu" },
                  { src: "/images/work/turkish-bar-mobile.webp", alt: it ? "Il sito del Turkish Bar sul telefono" : "Turkish Bar website on a phone", label: it ? "Sito" : "Website" },
                ]}
              />
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="price-heading" id="price" className="fp-ink">
        <div className="fp-wrap fp-pad">
          <h2 id="price-heading" className="fp-title fp-h2">
            {copy.pricing.title}
          </h2>
          <p className="mt-4 max-w-[66ch] text-[1.1rem] leading-relaxed">{copy.pricing.lede}</p>
          <ol className="mt-12 grid gap-6 lg:grid-cols-3">
            {copy.pricing.packages.map((p, i) => (
              <li key={p.name} className="fp-package">
                <h3 className="fp-title text-[2rem]">{p.name}</h3>
                <p className="mt-3 text-[1.05rem] leading-snug">{p.chooseIf}</p>
                <p className="mt-6">
                  <span className="fp-title block text-[3.4rem]">{fattoEuro(fattoPackages[i].setup, copy.lang)}</span>
                  <span className="mt-1 block text-[1.05rem] font-semibold">{copy.pricing.setup}</span>
                </p>
                <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-[1.05rem] font-semibold">
                  <span className="fp-title text-[1.9rem]">+ {fattoEuro(fattoPackages[i].monthly, copy.lang)}</span>
                  {copy.pricing.monthly}
                </p>
                <div className="fp-package-list">
                  {p.plus && <p className="mb-4 font-semibold">{p.plus}</p>}
                  <ul className="space-y-4">
                    {p.items.map((item) => (
                      <li key={item.name} className="flex gap-3">
                        <Check />
                        <span className="leading-snug">
                          <strong className="block text-[1.1rem] font-semibold">{item.name}</strong>
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="#demo" data-package={p.name} aria-label={`${copy.pricing.choose}: ${p.name}`} className="fp-btn fp-btn-ink w-full">
                  {copy.pricing.choose}
                </a>
              </li>
            ))}
          </ol>
          <p className="fp-title mt-10 max-w-[30ch] text-[1.7rem] leading-tight text-[#ffd100]">
            <a data-package="" href="#demo" className="underline decoration-2 underline-offset-[0.2em]">
              {copy.pricing.help}
            </a>
          </p>

          <div className="ft-care" id="lists">
            <div>
              <h3 className="fp-title">{it ? "Cosa copre il canone?" : "What’s the monthly fee for?"}</h3>
              <p>{copy.pricing.care}</p>
            </div>
            <div>
              <h3 className="fp-title">{it ? "Ci sono altri costi?" : "What costs extra?"}</h3>
              <p>{copy.pricing.extras}</p>
            </div>
          </div>
          <p className="ft-terms">
            {fattoLimits && (it
              ? `Se confermi, il sito va online ${fattoLimits.liveDays} giorni dopo l’invio del menu o del listino. `
              : `If you approve, the website goes live ${fattoLimits.liveDays} days after you send your menu or price list. `)}
            {copy.pricing.start}{" "}
            {it ? "Hotel, palestre, officine e dentisti hanno un sito più grande e prezzi a parte:" : "Hotels, gyms, garages and dentists have a bigger website and their own prices:"}{" "}
            <a href={hubPath[copy.lang]} className="underline underline-offset-[0.2em]">{it ? "scegli la tua attività" : "choose your trade"}</a>.
          </p>
          <details className="fp-details ft-more">
            <summary>{copy.offersTitle}<span className="fp-plus" aria-hidden="true">+</span></summary>
            {copy.offers.map((o) => <p key={o.name}><strong>{o.name}.</strong> {o.what}</p>)}
          </details>
        </div>
      </section>

      <section id="demo" aria-labelledby="demo-heading">
        <div className="fp-wrap ft-grid fp-pad ft-demo">
          <div>
            <h2 className="fp-title fp-h2" id="demo-heading">{copy.form.title.join(" ")}</h2>
            <p>{copy.form.lede}</p>
          </div>
          <div className="ft-compose-wrap">
            <Hand art={TAP_HAND} viewBox="0 -160 220 490" className="ft-demo-tap fp-tap" />
            <DemoForm copy={copy.form} email={personalInfo.email} whatsapp={fattoWhatsApp} />
          </div>
          <div className="ft-owner" id="promises">
            <img src="/images/portrait.jpg" width="512" height="640" alt={copy.about.alt} loading="lazy" />
            <p><strong>{copy.about.title}</strong> {copy.about.body}
              {fattoLimits && <span id="limits"> {it ? `Seguo al massimo ${fattoLimits.places} nuovi clienti al mese.` : `I take on up to ${fattoLimits.places} new clients a month.`}</span>}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" id="faq" className="bg-[#f3f3f3]">
        <div className="fp-wrap fp-pad">
          <h2 id="faq-heading" className="fp-title fp-h2">
            {copy.faqTitle}
          </h2>
          <div className="mt-8 max-w-[56rem] divide-y-2 divide-[#202020]/15 border-y-2 border-[#202020]/15">
            {faqs.map((f) => (
              <details key={f.question} className="fp-details">
                <summary className="flex min-h-16 items-center gap-4 py-4">
                  <h3 className="flex-1 text-[1.2rem] leading-snug font-semibold">{f.question}</h3>
                  <span aria-hidden="true" className="fp-plus">
                    +
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 text-[1.1rem] leading-relaxed">
                  {f.answer}
                  {f.link && <>{" "}<a href={f.link.href} className="fp-link">{f.link.label}</a></>}
                </p>
              </details>
            ))}
          </div>
          <div className="mt-8">{cta}</div>
        </div>
      </section>

      <footer className="fp-ink">
        <div className="fp-wrap flex flex-wrap items-center justify-between gap-6 py-10">
          <FattoMark className="h-14 w-auto" color="#ffd100" />
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="https://sinadehesh.com/" className="fp-link py-2">
              {copy.footer.by}
            </a>
            <a href={copy.example.casePath} className="fp-link py-2">
              {copy.footer.caseStudy}
            </a>
            <a href={hubPath[copy.lang]} className="fp-link py-2">
              {it ? "Hotel, palestre, officine e dentisti" : "Hotels, gyms, garages and dentists"}
            </a>
            <a href={copy.other.path} hrefLang={copy.other.lang} lang={copy.other.lang} className="fp-link py-2">
              {copy.other.label}
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0">
      <circle cx="12" cy="12" r="12" fill="#ffd100" />
      <path d="M6.5 12.5l3.7 3.7 7.3-8" fill="none" stroke="#202020" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
