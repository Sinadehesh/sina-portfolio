import type { Metadata, Viewport } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { TAP_HAND } from "./art";
import CommissionBill from "./CommissionBill";
import DemoForm, { WhatsAppLink } from "./DemoForm";
import { fredoka } from "./font";
import { FattoMark, Hand } from "./Logo";
import "./fatto.css";
import "./hotel.css";
import { personalInfo } from "@/lib/content";
import { fattoEuro, fattoLimits, fattoWhatsApp } from "@/lib/fatto";
import { hotelDraft, hotelPackages, hotelPaths, type HotelCopy } from "@/lib/fatto-hotel";
import { absoluteUrl, breadcrumbNode, faqPageNode, PERSON_ID } from "@/lib/schema";

export const hotelViewport: Viewport = { themeColor: "#10254a", colorScheme: "light" };

export function hotelMetadata(copy: HotelCopy): Metadata {
  return {
    title: copy.title,
    description: copy.description,
    ...(hotelDraft ? { robots: { index: false, follow: false } } : {}),
    alternates: {
      canonical: copy.path,
      languages: { en: hotelPaths.en, it: hotelPaths.it, "x-default": hotelPaths.en },
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: copy.path,
      locale: copy.lang === "it" ? "it_IT" : "en_US",
      images: [{ url: "/images/fatto-og.jpg", width: 1200, height: 630, alt: "Fatto!" }],
    },
  };
}

export default function HotelPage({ copy }: { copy: HotelCopy }) {
  const it = copy.lang === "it";
  const todo = hotelDraft ? <em className="fh-todo">{copy.todo}</em> : null;
  const cta = fattoWhatsApp ? (
    <WhatsAppLink number={fattoWhatsApp} intro={copy.form.intro} label={copy.cta} />
  ) : (
    <a className="fp-btn ft-primary" href="#demo">{copy.ctaShort}</a>
  );
  return (
    <div id="top" lang={copy.lang} className={`fatto fp fh ${fredoka.variable}`}>
      <JsonLd
        nodes={[
          {
            "@type": "WebPage",
            "@id": absoluteUrl(copy.path),
            url: absoluteUrl(copy.path),
            name: copy.title,
            description: copy.description,
            inLanguage: copy.lang,
            author: { "@id": PERSON_ID },
          },
          faqPageNode(copy.faqs, copy.path),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Fatto!", path: copy.mainPath },
            { name: copy.kicker, path: copy.path },
          ]),
        ]}
      />
      {hotelDraft && <p className="fh-draft">{copy.draft}</p>}
      <div className="fp-bar">
        <nav className="fp-wrap ft-nav" aria-label="Fatto!">
          <a href="#top"><FattoMark className="ft-logo" color="#ffffff" /></a>
          <a className="ft-wide" href="#bill">{copy.nav.bill}</a>
          <a className="ft-wide" href="#stay">{copy.nav.stay}</a>
          <a href="#price">{copy.nav.price}</a>
          <a href={copy.other.path} hrefLang={copy.other.lang} lang={copy.other.lang} aria-label={copy.other.label} className="ft-lang">
            {copy.other.lang.toUpperCase()}
          </a>
          <a href="#demo" className="fp-btn">{copy.ctaShort}</a>
        </nav>
      </div>

      <header className="fh-night">
        <div className="fp-wrap fh-hero">
          <div>
            <p className="fh-kicker">{copy.kicker}</p>
            <h1 className="fp-title">{copy.hero.title[0]} <span>{copy.hero.title[1]}</span></h1>
            <p className="fh-lede">{copy.hero.lede}</p>
            <p className="fh-free">{copy.hero.free}</p>
            <div className="ft-actions">
              {cta}
              {fattoWhatsApp && <a href="#demo" data-channel="mail" className="fp-link">{copy.mail}</a>}
            </div>
          </div>
          <div className="fh-door">
            <span className="fh-knob" aria-hidden="true" />
            <div className="fh-hanger">
              <span className="fh-hole" aria-hidden="true" />
              <p className="fh-tag">{copy.hanger.top}</p>
              <p className="fp-title">{copy.hanger.title}</p>
              <dl>
                {copy.hanger.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <p className="fh-foot">{copy.hanger.foot}</p>
            </div>
          </div>
        </div>
      </header>

      <section id="bill" aria-labelledby="bill-heading" className="fh-sky">
        <div className="fp-wrap fp-pad">
          <h2 id="bill-heading" className="fp-title fp-h2">{copy.bill.title}</h2>
          <p className="fh-intro">{copy.bill.lede}</p>
          <CommissionBill copy={copy.bill} lang={copy.lang}
            packages={copy.pricing.packages.map((p, i) => ({ name: p.name, ...hotelPackages[i] }))} />
        </div>
      </section>

      <section id="stay" aria-labelledby="stay-heading" className="fh-white">
        <div className="fp-wrap fp-pad">
          <h2 id="stay-heading" className="fp-title fp-h2">{copy.stay.title}</h2>
          <ol className="fh-steps">
            {copy.stay.steps.map((s) => (
              <li key={s.when}>
                <p className="fh-when">{s.when}</p>
                <h3 className="fp-title">{s.title}</h3>
                <p>{s.body}</p>
                {s.todo && todo}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="price" aria-labelledby="price-heading" className="fh-night">
        <div className="fp-wrap fp-pad">
          <h2 id="price-heading" className="fp-title fp-h2">{copy.pricing.title}</h2>
          <p className="fh-intro">{copy.pricing.lede}</p>
          <ol className="mt-10 grid gap-6 lg:grid-cols-3">
            {copy.pricing.packages.map((p, i) => (
              <li key={p.name} className="fp-package">
                <h3 className="fp-title text-[2rem]">{p.name}</h3>
                <p className="mt-3 text-[1.05rem] leading-snug">{p.chooseIf}</p>
                <p className="mt-6">
                  <span className="fp-title block text-[3.4rem]">{fattoEuro(hotelPackages[i].setup, copy.lang)}</span>
                  <span className="mt-1 block text-[1.05rem] font-semibold">{copy.pricing.setup}</span>
                </p>
                <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-[1.05rem] font-semibold">
                  <span className="fp-title text-[1.9rem]">+ {fattoEuro(hotelPackages[i].monthly, copy.lang)}</span>
                  {copy.pricing.monthly}
                </p>
                <div className="fp-package-list">
                  {p.plus && <p className="mb-4 font-semibold">{p.plus}</p>}
                  <ul className="space-y-4">
                    {p.items.map((item) => (
                      <li key={item.name} className="leading-snug">
                        <strong className="block text-[1.1rem] font-semibold">{item.name}</strong>
                        {item.detail}
                        {item.todo && todo}
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="#demo" data-package={p.name} aria-label={`${copy.pricing.choose}: ${p.name}`} className="fp-btn mt-6 w-full">
                  {copy.pricing.choose}
                </a>
              </li>
            ))}
          </ol>
          <p className="fh-extras">{copy.pricing.extras}</p>
        </div>
      </section>

      <section aria-labelledby="proof-heading" className="fh-white">
        <div className="fp-wrap fp-pad fh-proof">
          <img src="/images/work/turkish-bar-mobile.webp" width="624" height="1280" alt={copy.proof.alt} loading="lazy" />
          <div>
            <h2 id="proof-heading" className="fp-title fp-h2">{copy.proof.title}</h2>
            <p className="fh-intro">{copy.proof.body}</p>
            <a className="fp-link" href={copy.proof.href}>{copy.proof.link}</a>
          </div>
        </div>
      </section>

      <section id="demo" aria-labelledby="demo-heading" className="fh-sky">
        <div className="fp-wrap ft-grid fp-pad ft-demo">
          <div>
            <h2 className="fp-title fp-h2" id="demo-heading">{copy.form.title}</h2>
            <p>{copy.form.lede}</p>
          </div>
          <div className="ft-compose-wrap">
            <Hand art={TAP_HAND} viewBox="0 -160 220 490" className="ft-demo-tap fp-tap" />
            <DemoForm copy={copy.form} email={personalInfo.email} whatsapp={fattoWhatsApp} />
          </div>
          <div className="ft-owner">
            <img src="/images/portrait.jpg" width="512" height="640" alt={copy.about.alt} loading="lazy" />
            <p><strong>{copy.about.title}</strong> {copy.about.body}
              {fattoLimits && (it ? ` Seguo al massimo ${fattoLimits.places} nuovi clienti al mese.` : ` I take on up to ${fattoLimits.places} new clients a month.`)}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" id="faq" className="fh-white">
        <div className="fp-wrap fp-pad">
          <h2 id="faq-heading" className="fp-title fp-h2">{copy.faqTitle}</h2>
          <div className="fh-faq">
            {copy.faqs.map((f) => (
              <details key={f.question} className="fp-details">
                <summary className="flex min-h-16 items-center gap-4 py-4">
                  <h3 className="flex-1 text-[1.2rem] leading-snug font-semibold">{f.question}</h3>
                  <span aria-hidden="true" className="fp-plus">+</span>
                </summary>
                <p className="max-w-[62ch] pb-6 text-[1.1rem] leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="fh-night">
        <div className="fp-wrap flex flex-wrap items-center justify-between gap-6 py-10">
          <FattoMark className="h-14 w-auto" color="#ffffff" />
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/" className="fp-link py-2">{copy.by}</a>
            <a href={copy.mainPath} className="fp-link py-2">{copy.main}</a>
            <a href={copy.other.path} hrefLang={copy.other.lang} lang={copy.other.lang} className="fp-link py-2">{copy.other.label}</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
