import type { Metadata } from "next";
import Contact from "@/components/home/Contact";
import Faq from "@/components/home/Faq";
import JsonLd from "@/components/seo/JsonLd";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getCaseStudy, personalInfo } from "@/lib/content";
import { faqs } from "@/lib/faq";
import { loZio } from "@/lib/lozio";
import { absoluteUrl, breadcrumbNode, caseStudyPath, faqPageNode, PERSON_ID } from "@/lib/schema";

const path = loZio.path;
const title = `${loZio.name}: local marketing for bars, cafés and shops in Torino`;
const description =
  "Lo Zio del Marketing, by Sina Dehesh, helps bars, cafés, restaurants and shops in Torino get found on Google Maps, show their menu online and get more real reviews with tap-to-review table cards. Explained in plain words, no technical knowledge needed.";

const topicFaqs = faqs.filter((f) => f.topic === "local-marketing");
const example = getCaseStudy(loZio.example);
const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(loZio.name)}`;

/** The numbers from the Turkish Bar work, each with where it comes from. */
const results = [
  { value: "300,000+", label: "times Google Maps showed the bar after its name was corrected (Google's count)" },
  { value: "99 / 100", label: "Google's speed score for the website, on phones / computers" },
  { value: "A", label: "grade from an independent SEO audit (The HOTH)" },
  { value: "1 tap", label: "from the table card to a Google review or the menu" },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: ["/images/work/turkish-bar-torino.webp"] },
};

export default function LoZioPage() {
  const orgId = absoluteUrl(`${path}#organization`);
  return (
    <>
      <JsonLd
        nodes={[
          {
            "@type": "WebPage",
            "@id": absoluteUrl(path),
            url: absoluteUrl(path),
            name: title,
            description,
            about: { "@id": absoluteUrl(`${path}#service`) },
            author: { "@id": PERSON_ID },
          },
          {
            "@type": "Organization",
            "@id": orgId,
            name: loZio.name,
            url: absoluteUrl(path),
            description: loZio.lede,
            founder: { "@id": PERSON_ID },
            areaServed: ["Torino", "Milano", "Italy"].map((name) => ({ "@type": "Place", name })),
          },
          {
            "@type": "Service",
            "@id": absoluteUrl(`${path}#service`),
            name: loZio.tagline,
            serviceType: "Local marketing",
            description,
            provider: { "@id": orgId },
            areaServed: ["Torino", "Milano", "Italy"].map((name) => ({ "@type": "Place", name })),
            audience: { "@type": "BusinessAudience", audienceType: "Bars, cafés, restaurants and shops" },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${loZio.name} services`,
              itemListElement: loZio.offers.map((o) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: o.name, description: `${o.what} ${o.why}` },
              })),
            },
            ...(example ? { subjectOf: { "@id": absoluteUrl(`${caseStudyPath(example.slug)}#work`) } } : {}),
          },
          faqPageNode(topicFaqs, path),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: loZio.name, path },
          ]),
        ]}
      />

      <header className="stage relative overflow-hidden">
        <MediaSlot hue="#e8a33d" priority className="vignette absolute inset-0" />
        <div aria-hidden="true" className="hero-scrim absolute inset-0 z-[2]" />
        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-12 px-5 pt-36 pb-20 sm:px-10 md:pt-44 md:pb-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">{loZio.name} · Torino</p>
            <h1 className="display mt-5 text-[clamp(2.7rem,6.4vw,5.5rem)]">
              {loZio.name}
              <span className="mt-3 block text-[0.5em] leading-tight tracking-[-0.01em] text-ivory-dim">
                More customers through your door. No technical talk.
              </span>
            </h1>
            <p className="lede mt-8 max-w-[52ch] text-ivory-dim">{loZio.lede}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={mailto} className="btn btn-ember">
                Tell me about your place <span aria-hidden="true">→</span>
              </a>
              <a href="#example" className="btn btn-ghost">
                See a real example
              </a>
            </div>
            <ul className="mt-9 flex flex-wrap gap-2 text-sm text-ivory-dim">
              {["Google Maps", "Website", "Table review cards", "Google search", "Search Console & Analytics"].map((t) => (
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
              alt="The page a guest sees after tapping the table card at Turkish Bar: “Grazie della visita!”, a bright button to write a Google review and a second button for the menu and prices"
              width={780}
              height={1328}
              className="mx-auto block h-auto w-full max-w-[19rem] rounded-[2rem] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] ring-1 ring-ivory/15"
            />
            <figcaption className="mx-auto mt-4 max-w-[19rem] text-center text-sm text-ivory-faint">
              What a guest at Turkish Bar sees after tapping the card on the table.
            </figcaption>
          </figure>
        </div>
      </header>

      <Section id="offers" tone="paper">
        <SectionHeading
          id="offers"
          eyebrow="What I do"
          title="What I can do for your business"
          lede="Pick one, or all of them. Each one in plain words: what you get, what you do, and why it helps."
        />
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-ink/10 ring-1 ring-ink/10 md:grid-cols-2 lg:grid-cols-3" data-stagger>
          {loZio.offers.map((o, i) => (
            <li key={o.name} className="reveal flex flex-col bg-paper p-8">
              <span className="font-mono text-xs text-ember-ink">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-serif text-[1.7rem] leading-tight font-semibold">{o.name}</h3>
              <p className="mt-3 text-[1.0625rem] leading-relaxed">{o.what}</p>
              <dl className="mt-6 space-y-3 border-t border-ink/12 pt-5 text-[0.9375rem] leading-relaxed">
                <div>
                  <dt className="inline font-semibold">What you do: </dt>
                  <dd className="inline text-ink-dim">{o.youDo}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Why it helps: </dt>
                  <dd className="inline text-ink-dim">{o.why}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
        <p className="mt-8 flex items-start gap-3 text-ink-dim">
          <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
          {loZio.comingSoon}
        </p>
      </Section>

      {example && (
        <Section id="example" tone="stage">
          <SectionHeading
            id="example"
            eyebrow="A real example"
            title="Turkish Bar, Torino"
            lede="A small kiosk bar in Parco Braccini. It was on Google Maps under the wrong name, with no website and no menu online. Here is what it has now."
          />
          <figure>
            <a
              href={example.url}
              target="_blank"
              rel="noopener"
              className="block overflow-hidden rounded-2xl shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] ring-1 ring-ivory/10"
              aria-label="Open turkishbartorino.it in a new tab"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
              <img
                src="/images/work/turkish-bar-torino.webp"
                alt="The Turkish Bar website on a computer: “il bar all'aperto sotto gli alberi di Torino”, the buttons “Guarda menu e prezzi” and “Come arrivare”, a live “Aperto ora” badge and a photo of the kiosk"
                width={1600}
                height={1000}
                loading="lazy"
                className="block h-auto w-full"
              />
            </a>
            <figcaption className="mt-3 text-sm leading-relaxed text-ivory-dim">
              The website. The first screen answers what people want to know: what it is, where it is, whether it is open now,
              the menu and the way there. Each is one tap away.
            </figcaption>
          </figure>

          <div className="mt-16 grid items-start gap-12 md:grid-cols-2">
            {[
              {
                src: "/images/work/turkish-bar-review-page.webp",
                alt: "The thank-you page that opens from the table card, with the button to write a Google review",
                step: "1. The guest taps the card",
                caption:
                  "A small card sits on each table. The guest holds a phone near it and this page opens: a thank-you, then the button to write a Google review. No app, and the same ask for every guest.",
              },
              {
                src: "/images/work/turkish-bar-menu-page.webp",
                alt: "The phone menu page of Turkish Bar: large text, sections as buttons, prices in clear pills and allergens in words",
                step: "2. Or reads the menu",
                caption:
                  "The second button opens the menu, made to read on a phone in the sun: large dark text, prices and allergens in plain words, and three text sizes.",
              },
            ].map((s) => (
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
            {results.map((r) => (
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
            <a href={caseStudyPath(example.slug)} className="btn btn-ember">
              How it was built: the full case study <span aria-hidden="true">→</span>
            </a>
            <a href={example.url} target="_blank" rel="noopener" className="btn btn-ghost">
              Visit turkishbartorino.it ↗
            </a>
          </div>
        </Section>
      )}

      <Section id="how" tone="paper-deep">
        <SectionHeading id="how" eyebrow="How it works" title="Four steps, and you only do two" />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {loZio.steps.map((s, i) => (
            <li key={s.step} className="rounded-2xl bg-paper p-7 ring-1 ring-ink/10">
              <span className="font-mono text-xs text-ember-ink">Step {i + 1}</span>
              <p className="mt-3 font-serif text-[1.6rem] leading-tight font-semibold">{s.step}</p>
              <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink-dim">{s.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="promises" tone="paper">
        <SectionHeading id="promises" eyebrow="Promises" title="What you can count on" />
        <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2">
          {loZio.promises.map((p) => (
            <li key={p.title} className="border-t border-ink/15 pt-5">
              <h3 className="font-serif text-[1.6rem] leading-tight font-semibold">{p.title}</h3>
              <p className="mt-2 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-dim">{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="words" tone="paper-deep">
        <SectionHeading
          id="words"
          eyebrow="Plain language"
          title="Words you may hear, explained"
          lede="You don't need to learn these. They are here in case someone uses them with you."
        />
        <dl className="grid gap-px overflow-hidden rounded-2xl bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-2">
          {loZio.glossary.map((g) => (
            <div key={g.word} className="bg-paper p-7">
              <dt className="font-serif text-[1.35rem] leading-tight font-semibold">{g.word}</dt>
              <dd className="mt-2 text-[1.0625rem] leading-relaxed text-ink-dim">{g.meaning}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Faq items={topicFaqs} title="Questions owners ask" tone="paper" />
      <Contact title={<>Run a bar, café or shop? Tell me about it.</>} subject={loZio.name} />
    </>
  );
}
