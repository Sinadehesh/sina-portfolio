import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import JsonLd from "@/components/seo/JsonLd";
import { OK_HAND, RUN_HAND, TAP_HAND, THUMB_HAND } from "./art";
import DemoForm from "./DemoForm";
import { FattoMark, FattoOpening, Hand } from "./Logo";
import { getCaseStudy, personalInfo } from "@/lib/content";
import type { FaqItem } from "@/lib/faq";
import { fattoEuro, fattoExample, fattoLimits, fattoPackages, fattoPaths, fattoWhatsApp, type FattoCopy } from "@/lib/fatto";
import { absoluteUrl, breadcrumbNode, caseStudyPath, faqPageNode, PERSON_ID } from "@/lib/schema";

const fredoka = localFont({
  src: [{ path: "../../app/fonts/fredoka-latin.woff2", weight: "300 700", style: "normal" }],
  variable: "--font-fredoka",
  display: "swap",
});

/** The hand on each of the three steps: say yes, send a photo, done. */
const STEP_HANDS = [
  // Each arm runs off the card's edge it comes from: right, top, bottom.
  { art: THUMB_HAND, viewBox: "40 10 280 260", className: "right-0 top-1/2 h-44 -translate-y-1/2" },
  { art: RUN_HAND, viewBox: "-40 0 300 300", className: "top-0 left-1/2 h-48 -translate-x-1/2" },
  { art: OK_HAND, viewBox: "40 20 310 440", className: "bottom-0 left-1/2 h-52 -translate-x-1/2" },
];

/** The logo on yellow, for link previews (1200 × 630). */
const OG_IMAGE = "/images/fatto-og.jpg";
const IMAGE = "/images/work/turkish-bar-torino.webp";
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

  /** Puts Sina's confirmed numbers into a sentence such as "{places} new places a month". */
  const withLimits = (text: string) =>
    text.replace(/\{(\w+)\}/g, (_, key: string) => String(fattoLimits?.[key as keyof typeof fattoLimits] ?? ""));
  const limitLines = fattoLimits ? [copy.limits.demo, copy.limits.live, copy.limits.places].map(withLimits) : [];
  const cta = (
    <a href="#demo" className="fp-btn">
      {copy.cta}
    </a>
  );

  return (
    <div lang={copy.lang} className={`fatto fp ${fredoka.variable}`}>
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
            name: copy.tagline,
            serviceType: copy.lang === "it" ? "Marketing locale" : "Local marketing",
            description: copy.description,
            provider: { "@id": ORG_ID },
            areaServed: places,
            audience: {
              "@type": "BusinessAudience",
              audienceType: copy.lang === "it" ? "Bar, ristoranti, palestre, dentisti e negozi" : "Bars, restaurants, gyms, dentists and shops",
            },
            offers: copy.pricing.packages.map((p, i) => ({
              "@type": "Offer" as const,
              name: p.name,
              description: [p.plus, p.items.map((item) => item.name).join(", ")].filter(Boolean).join(" "),
              url: absoluteUrl(`${path}#price`),
              priceSpecification: [
                {
                  "@type": "UnitPriceSpecification" as const,
                  name: copy.pricing.setup,
                  price: fattoPackages[i].setup,
                  priceCurrency: "EUR",
                  valueAddedTaxIncluded: false,
                },
                {
                  "@type": "UnitPriceSpecification" as const,
                  name: copy.pricing.monthly,
                  price: fattoPackages[i].monthly,
                  priceCurrency: "EUR",
                  valueAddedTaxIncluded: false,
                  unitCode: "MON",
                },
              ],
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

      <div className="fp-bar">
        <div className="fp-wrap flex h-16 items-center justify-between gap-4">
          <a href="#top" className="shrink-0">
            <FattoMark className="h-10 w-auto" />
          </a>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href={copy.other.path} hrefLang={copy.other.lang} lang={copy.other.lang} className="fp-link py-3 text-[0.95rem]" aria-label={copy.other.label}>
              {copy.other.lang.toUpperCase()}
            </a>
            <a href="#demo" className="fp-btn fp-btn-ink !min-h-11 !px-5 !py-2 !text-base">
              {copy.ctaShort}
            </a>
          </div>
        </div>
      </div>

      <header>
        <div className="fp-counter">
          <FattoOpening className="mx-auto max-w-[min(46rem,68svh)]" />
        </div>
        <div className="fp-ink">
          <div className="fp-wrap grid gap-6 pt-10 pb-14 md:pt-12 md:pb-20 lg:grid-cols-12 lg:items-start lg:gap-12">
            <h1 className="fp-title text-[clamp(2.75rem,7vw,5.75rem)] lg:col-span-7">
              {copy.hero.title[0]} <span className="block text-[#ffd100]">{copy.hero.title[1]}</span>
            </h1>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-[1.15rem] leading-relaxed">{copy.hero.lede}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                {cta}
                <p className="text-[1rem] text-[#d6d6d6]">{copy.ctaNote}</p>
              </div>
              {limitLines.length > 0 && (
                <ul className="mt-6 grid gap-2.5 text-[1.05rem] leading-snug font-semibold">
                  {limitLines.map((text) => (
                    <li key={text} className="flex gap-3">
                      <Check />
                      {text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </header>

      <section aria-labelledby="how-heading" id="how" className="bg-white">
        <div className="fp-wrap fp-pad">
          <h2 id="how-heading" className="fp-title fp-h2">
            {copy.steps.title}
          </h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {copy.steps.items.map((s, i) => (
              <li key={s.step} className="fp-card fp-step flex flex-col bg-[#ffd100]">
                <div className="relative h-56">
                  <Hand art={STEP_HANDS[i].art} viewBox={STEP_HANDS[i].viewBox} className={`absolute w-auto ${STEP_HANDS[i].className}`} />
                </div>
                <div className="flex-1 border-t-[5px] border-[#202020] bg-white p-6">
                  <h3 className="fp-title text-[1.9rem]">{s.step}</h3>
                  <p className="mt-2 text-[1.1rem] leading-relaxed">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="lists-heading" id="lists" className="bg-[#ffd100]">
        <div className="fp-wrap fp-pad">
          <h2 id="lists-heading" className="fp-title fp-h2">
            {copy.lists.title}
          </h2>
          <p className="mt-4 max-w-[46ch] text-[1.2rem] leading-relaxed">{copy.lists.lede}</p>
          <div className="mt-12 grid items-start gap-6 lg:grid-cols-12">
            <div className="fp-card -rotate-1 bg-white p-7 lg:col-span-4">
              <h3 className="fp-title text-[2.2rem]">{copy.lists.you}</h3>
              <ul className="mt-5 space-y-4 text-[1.1rem] leading-snug">
                {copy.lists.youItems.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 rounded-md border-[3px] border-[#202020]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="fp-card fp-ink p-7 sm:p-9 lg:col-span-8">
              <h3 className="fp-title text-[2.2rem] text-[#ffd100]">{copy.lists.me}</h3>
              <ul className="mt-5 grid gap-x-8 gap-y-4 text-[1.1rem] leading-snug sm:grid-cols-2">
                {copy.lists.meItems.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {example && (
        <section aria-labelledby="example-heading" id="example" className="bg-white">
          <div className="fp-wrap fp-pad">
            <h2 id="example-heading" className="fp-title fp-h2">
              {copy.example.title}
            </h2>
            <p className="mt-4 max-w-[52ch] text-[1.2rem] leading-relaxed">{copy.example.lede}</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-[1.5rem] bg-[#ececec] p-7">
                <h3 className="fp-title text-[1.6rem]">{copy.example.beforeLabel}</h3>
                <ul className="mt-4 space-y-3 text-[1.1rem] leading-snug">
                  {copy.example.before.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="fp-card bg-[#ffd100] p-7">
                <h3 className="fp-title text-[1.6rem]">{copy.example.afterLabel}</h3>
                <ul className="mt-4 space-y-3 text-[1.1rem] leading-snug font-medium">
                  {copy.example.after.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
              <figure className="lg:col-span-7">
                <a href={example.url} target="_blank" rel="noopener" className="fp-card block overflow-hidden" aria-label={copy.example.siteLink.replace(" ↗", "")}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
                  <img src={IMAGE} alt={copy.example.siteAlt} width={1600} height={1000} loading="lazy" className="block h-auto w-full" />
                </a>
              </figure>
              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-5">
                {copy.example.phones.map((s) => (
                  <figure key={s.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
                    <img src={s.src} alt={s.alt} width={780} height={1328} loading="lazy" className="fp-phone block h-auto w-full" />
                    <figcaption className="mt-3 font-semibold">{s.step}</figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <dl className="mt-14 grid gap-x-10 gap-y-8 border-t-[5px] border-[#202020] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {copy.example.results.map((r) => (
                <div key={r.value} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-[1rem] leading-snug">{r.label}</dt>
                  <dd className="fp-title text-[2.6rem]">{r.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
              <a href={copy.example.casePath} className="fp-link py-2">
                {copy.example.caseLink}
              </a>
              <a href={example.url} target="_blank" rel="noopener" className="fp-link py-2">
                {copy.example.siteLink}
              </a>
            </p>
          </div>
        </section>
      )}

      <section aria-labelledby="price-heading" id="price" className="fp-ink">
        <div className="fp-wrap fp-pad">
          <h2 id="price-heading" className="fp-title fp-h2">
            {copy.pricing.title}
          </h2>
          <p className="mt-4 max-w-[46ch] text-[1.2rem] leading-relaxed">{copy.pricing.lede}</p>
          <ol className="mt-12 grid gap-6 lg:grid-cols-3">
            {copy.pricing.packages.map((p, i) => (
              <li key={p.name} className="fp-package">
                {fattoPackages[i].recommended && <p className="fp-recommended">{copy.pricing.recommended}</p>}
                <h3 className="fp-title text-[2rem]">{p.name}</h3>
                <p className="mt-3 text-[1.05rem] leading-snug">{p.chooseIf}</p>
                <p className="mt-6">
                  <span className="fp-title block text-[3.4rem]">{fattoEuro(fattoPackages[i].setup, copy.lang)}</span>
                  <span className="mt-1 block text-[1.05rem] font-semibold">{copy.pricing.setup}</span>
                </p>
                <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-[1.05rem] font-semibold">
                  <span className="fp-title text-[1.9rem]">+ {fattoEuro(fattoPackages[i].monthly, copy.lang)}</span>
                  {copy.pricing.monthly}
                  <span className="w-full font-normal">{p.term}</span>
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
            <a href="#demo" className="underline decoration-2 underline-offset-[0.2em]">
              {copy.pricing.help}
            </a>
          </p>

          <div className="mt-16 grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="fp-title text-[1.8rem]">{copy.offersTitle}</h3>
              <div className="mt-4 divide-y divide-white/20 border-y border-white/20">
                {copy.offers.map((o) => (
                  <details key={o.name} className="fp-details">
                    <summary className="flex min-h-16 items-center gap-4 py-3 text-[1.2rem] font-semibold">
                      <Check />
                      <span className="flex-1">{o.name}</span>
                      <span aria-hidden="true" className="fp-plus">
                        +
                      </span>
                    </summary>
                    <div className="max-w-[60ch] pb-6 pl-10 text-[1.05rem] leading-relaxed text-[#e6e6e6]">
                      <p>{o.what}</p>
                      <p className="mt-3">
                        <strong className="text-white">{copy.whyLabel}</strong> {o.why}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <h3 className="fp-title text-[1.8rem]">{copy.pricing.demoTitle}</h3>
              <p className="mt-3 text-[1.1rem] leading-relaxed">{copy.pricing.demoBody}</p>
              <p className="mt-5 text-[1rem] leading-relaxed text-[#d6d6d6]">{copy.pricing.start}</p>
              <p className="mt-3 text-[1rem] leading-relaxed text-[#d6d6d6]">{copy.pricing.extras}</p>
            </div>
          </div>
        </div>
      </section>

      {fattoLimits && (
        <section aria-labelledby="limits-heading" id="limits" className="bg-[#ffee32]">
          <div className="fp-wrap fp-pad">
            <h2 id="limits-heading" className="fp-title fp-h2">
              {withLimits(copy.limits.title)}
            </h2>
            <p className="mt-4 max-w-[46ch] text-[1.2rem] leading-relaxed">{copy.limits.why}</p>
            <ul className="mt-8 flex flex-wrap gap-3 text-[1.15rem] font-semibold">
              {[copy.limits.demo, copy.limits.live].map((text) => (
                <li key={text} className="rounded-full border-[4px] border-[#202020] bg-white px-5 py-2">
                  {withLimits(text)}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="promises-heading" id="promises" className="bg-white">
        <div className="fp-wrap fp-pad grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
            <img src="/images/portrait.jpg" alt={copy.about.alt} width={512} height={640} loading="lazy" className="fp-card block aspect-square h-auto w-full max-w-[20rem] object-cover object-[50%_35%]" />
            <h2 className="fp-title mt-8 text-[2.2rem]">{copy.about.title}</h2>
            <p className="mt-3 max-w-[40ch] text-[1.15rem] leading-relaxed">{copy.about.body}</p>
          </div>
          <div className="lg:col-span-7">
            <h2 id="promises-heading" className="fp-title text-[2.2rem]">
              {copy.promisesTitle}
            </h2>
            <ul className="mt-6 space-y-7">
              {copy.promises.map((p) => (
                <li key={p.title}>
                  <h3 className="text-[1.3rem] font-semibold">{p.title}</h3>
                  <p className="mt-1 max-w-[56ch] text-[1.1rem] leading-relaxed">{p.body}</p>
                </li>
              ))}
            </ul>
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
                <p className="max-w-[62ch] pb-6 text-[1.1rem] leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="demo-heading" id="demo" className="overflow-hidden bg-[#ffd100]">
        <div className="fp-wrap fp-pad grid items-center gap-10 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <h2 id="demo-heading" className="fp-title text-[clamp(3.25rem,9vw,7.5rem)]">
              {copy.form.title[0]} <span className="block">{copy.form.title[1]}</span>
            </h2>
            <p className="mt-6 max-w-[42ch] text-[1.2rem] leading-relaxed">{copy.form.lede}</p>
            {limitLines.length > 0 && <p className="mt-4 text-[1.2rem] font-semibold">{limitLines[2]}.</p>}
          </div>
          <div className="relative lg:col-span-6">
            <Hand art={TAP_HAND} viewBox="0 -160 220 490" className="fp-tap absolute -top-64 right-8 hidden h-72 w-auto lg:block" />
            <DemoForm copy={copy.form} packages={copy.pricing.packages.map((p) => p.name)} email={personalInfo.email} whatsapp={fattoWhatsApp} />
          </div>
        </div>
      </section>

      <footer className="fp-ink">
        <div className="fp-wrap flex flex-wrap items-center justify-between gap-6 py-10">
          <FattoMark className="h-14 w-auto" color="#ffd100" />
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/" className="fp-link py-2">
              {copy.footer.by}
            </a>
            <a href={copy.example.casePath} className="fp-link py-2">
              {copy.footer.caseStudy}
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
