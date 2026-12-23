import type { Metadata } from "next";
import Contact from "@/components/home/Contact";
import Faq from "@/components/home/Faq";
import JsonLd from "@/components/seo/JsonLd";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getCaseStudy, personalInfo } from "@/lib/content";
import type { FaqItem } from "@/lib/faq";
import { fattoExample, fattoPaths, fattoPrice, fattoWhatsApp, type FattoCopy } from "@/lib/fatto";
import { absoluteUrl, breadcrumbNode, caseStudyPath, faqPageNode, PERSON_ID } from "@/lib/schema";

const IMAGE = "/images/work/turkish-bar-torino.webp";
const AREAS = ["Torino", "Milano", "Italy"];
/** One organization for both languages, defined at the English URL. */
const ORG_ID = absoluteUrl(`${fattoPaths.en}#organization`);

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
      images: [IMAGE],
    },
  };
}

export default function FattoPage({ copy, faqs }: { copy: FattoCopy; faqs: FaqItem[] }) {
  const { path } = copy;
  const example = getCaseStudy(fattoExample);
  const { subject, body } = copy.demoEmail;
  const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsapp = fattoWhatsApp ? `https://wa.me/${fattoWhatsApp}?text=${encodeURIComponent(subject)}` : undefined;
  const serviceId = absoluteUrl(`${path}#service`);
  const places = AREAS.map((name) => ({ "@type": "Place" as const, name }));

  return (
    <div lang={copy.lang} className="fatto">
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
              audienceType: copy.lang === "it" ? "Bar, caffè, ristoranti e negozi" : "Bars, cafés, restaurants and shops",
            },
            offers: {
              "@type": "Offer",
              name: copy.pricing.title,
              url: absoluteUrl(`${path}#price`),
              priceSpecification: [
                {
                  "@type": "UnitPriceSpecification",
                  name: copy.pricing.plans[0].unit,
                  price: fattoPrice.setup,
                  priceCurrency: "EUR",
                },
                {
                  "@type": "UnitPriceSpecification",
                  name: copy.pricing.plans[1].unit,
                  price: fattoPrice.monthly,
                  priceCurrency: "EUR",
                  unitCode: "MON",
                },
              ],
            },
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

      <header className="stage relative overflow-hidden">
        <MediaSlot hue="#7b2cbf" priority className="vignette absolute inset-0" />
        <div aria-hidden="true" className="hero-scrim absolute inset-0 z-[2]" />
        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-12 px-5 pt-36 pb-20 sm:px-10 md:pt-44 md:pb-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <p className="eyebrow">{copy.name} · Torino</p>
              <a
                href={copy.other.path}
                hrefLang={copy.other.lang}
                lang={copy.other.lang}
                className="rounded-full px-3 py-1 text-sm text-ivory-dim ring-1 ring-ivory/25 transition-colors hover:text-ivory hover:ring-ember"
              >
                {copy.other.label} <span aria-hidden="true">→</span>
              </a>
            </div>
            <h1 className="display mt-5 text-[clamp(2.7rem,6.4vw,5.5rem)]">
              {copy.name}
              <span className="mt-3 block text-[0.5em] leading-tight tracking-[-0.01em] text-ivory-dim">
                {copy.subtitle}
              </span>
            </h1>
            <p className="lede mt-8 max-w-[52ch] text-ivory-dim">{copy.lede}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={mailto} className="btn btn-ember">
                {copy.cta} <span aria-hidden="true">→</span>
              </a>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener" className="btn btn-ghost">
                  {copy.whatsappCta}
                </a>
              )}
              <a href="#example" className="btn btn-ghost">
                {copy.ctaExample}
              </a>
            </div>
            <ul className="mt-9 flex flex-wrap gap-2 text-sm text-ivory-dim">
              {copy.chips.map((t) => (
                <li key={t} className="rounded-full px-3 py-1 ring-1 ring-ivory/20">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <figure className="lg:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
            <img
              src="/images/work/turkish-bar-review-page.webp"
              alt={copy.heroAlt}
              width={780}
              height={1328}
              className="mx-auto block h-auto w-full max-w-[19rem] rounded-[2rem] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] ring-1 ring-ivory/15"
            />
            <figcaption className="mx-auto mt-4 max-w-[19rem] text-center text-sm text-ivory-faint">
              {copy.heroCaption}
            </figcaption>
          </figure>
        </div>
      </header>

      <Section id="offers" tone="paper">
        <SectionHeading id="offers" eyebrow={copy.offersEyebrow} title={copy.offersTitle} lede={copy.offersLede} />
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-ink/10 ring-1 ring-ink/10 md:grid-cols-2 lg:grid-cols-3" data-stagger>
          {copy.offers.map((o, i) => (
            <li key={o.name} className="reveal flex flex-col bg-paper p-8">
              <span className="font-mono text-xs text-ember-ink">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-serif text-[1.7rem] leading-tight font-semibold">{o.name}</h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed">{o.what}</p>
              <dl className="mt-6 space-y-3 border-t border-ink/12 pt-5 text-[0.9375rem] leading-relaxed">
                <div>
                  <dt className="inline font-semibold">{copy.youDoLabel} </dt>
                  <dd className="inline text-ink-dim">{o.youDo}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">{copy.whyLabel} </dt>
                  <dd className="inline text-ink-dim">{o.why}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
        <p className="mt-8 flex items-start gap-3 text-ink-dim">
          <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
          {copy.comingSoon}
        </p>
      </Section>

      <Section id="price" tone="paper-deep">
        <SectionHeading id="price" eyebrow={copy.pricing.eyebrow} title={copy.pricing.title} lede={copy.pricing.lede} />
        <div className="grid gap-4 md:grid-cols-2">
          {copy.pricing.plans.map((p) => (
            <div key={p.price} className="rounded-2xl bg-paper p-8 ring-1 ring-ink/10">
              <h3>
                <span className="display block text-[clamp(2.8rem,5vw,4.25rem)]">{p.price}</span>
                <span className="mt-2 block text-[1.0625rem] font-semibold">{p.unit}</span>
              </h3>
              <ul className="mt-6 space-y-3 border-t border-ink/12 pt-6 text-[1.0625rem] leading-relaxed text-ink-dim">
                {p.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-[72ch] text-ink-dim">{copy.pricing.extras}</p>
        <div className="mt-12 flex flex-col items-start gap-6 border-t border-ink/15 pt-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-serif text-[1.7rem] leading-tight font-semibold">{copy.pricing.demoTitle}</h3>
            <p className="mt-2 max-w-[56ch] text-[1.0625rem] leading-relaxed text-ink-dim">{copy.pricing.demoBody}</p>
          </div>
          <a href={mailto} className="btn btn-ember shrink-0">
            {copy.cta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </Section>

      {example && (
        <Section id="example" tone="stage">
          <SectionHeading id="example" eyebrow={copy.example.eyebrow} title={copy.example.title} lede={copy.example.lede} />
          <figure>
            <a
              href={example.url}
              target="_blank"
              rel="noopener"
              className="block overflow-hidden rounded-2xl shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] ring-1 ring-ivory/10"
              aria-label={copy.example.siteLink.replace(" ↗", "")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
              <img
                src={IMAGE}
                alt={copy.example.siteAlt}
                width={1600}
                height={1000}
                loading="lazy"
                className="block h-auto w-full"
              />
            </a>
            <figcaption className="mt-3 text-sm leading-relaxed text-ivory-dim">{copy.example.siteCaption}</figcaption>
          </figure>

          <div className="mt-16 grid items-start gap-12 md:grid-cols-2">
            {copy.example.phones.map((s) => (
              <figure key={s.src} className="grid gap-6 sm:grid-cols-[minmax(0,15rem)_1fr] sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
                <img
                  src={s.src}
                  alt={s.alt}
                  width={780}
                  height={1328}
                  loading="lazy"
                  className="block h-auto w-full max-w-[15rem] rounded-[1.75rem] ring-1 ring-ivory/15"
                />
                <figcaption>
                  <span className="block font-serif text-[1.5rem] leading-snug font-semibold">{s.step}</span>
                  <span className="mt-2 block text-ivory-dim">{s.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <dl className="mt-20 grid gap-px overflow-hidden rounded-2xl bg-ivory/10 ring-1 ring-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
            {copy.example.results.map((r) => (
              <div key={r.value} className="bg-charcoal-900 p-7">
                <dt className="sr-only">{r.label}</dt>
                <dd>
                  <span className="display block text-[clamp(2.2rem,4vw,3.25rem)] text-ember">{r.value}</span>
                  <span className="mt-2 block text-[0.9375rem] text-ivory-dim">{r.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={copy.example.casePath} className="btn btn-ember">
              {copy.example.caseLink} <span aria-hidden="true">→</span>
            </a>
            <a href={example.url} target="_blank" rel="noopener" className="btn btn-ghost">
              {copy.example.siteLink}
            </a>
          </div>
        </Section>
      )}

      <Section id="how" tone="paper-deep">
        <SectionHeading id="how" eyebrow={copy.stepsEyebrow} title={copy.stepsTitle} />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {copy.steps.map((s, i) => (
            <li key={s.step} className="rounded-2xl bg-paper p-7 ring-1 ring-ink/10">
              <span className="font-mono text-xs text-ember-ink">
                {copy.stepLabel} {i + 1}
              </span>
              <p className="mt-3 font-serif text-[1.6rem] leading-tight font-semibold">{s.step}</p>
              <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink-dim">{s.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="promises" tone="paper">
        <SectionHeading id="promises" eyebrow={copy.promisesEyebrow} title={copy.promisesTitle} />
        <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2">
          {copy.promises.map((p) => (
            <li key={p.title} className="border-t border-ink/15 pt-5">
              <h3 className="font-serif text-[1.6rem] leading-tight font-semibold">{p.title}</h3>
              <p className="mt-2 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-dim">{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="words" tone="paper-deep">
        <SectionHeading id="words" eyebrow={copy.wordsEyebrow} title={copy.wordsTitle} lede={copy.wordsLede} />
        <dl className="grid gap-px overflow-hidden rounded-2xl bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-2">
          {copy.glossary.map((g) => (
            <div key={g.word} className="bg-paper p-7">
              <dt className="font-serif text-[1.35rem] leading-tight font-semibold">{g.word}</dt>
              <dd className="mt-2 text-[1.0625rem] leading-relaxed text-ink-dim">{g.meaning}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Faq
        items={faqs}
        title={copy.faqTitle}
        eyebrow={copy.faqEyebrow}
        seeLabel={copy.faqSee}
        proofHref={(slug) => (slug === fattoExample ? copy.example.casePath : caseStudyPath(slug))}
        tone="paper"
      />
      <Contact
        title={copy.contact.title}
        subject={subject}
        body={body}
        band={copy.contact.band}
        label={copy.contact.label}
        button={copy.contact.button}
        note={copy.contact.note}
      />
    </div>
  );
}
