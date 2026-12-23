import type { Metadata } from "next";
import Contact from "@/components/home/Contact";
import JsonLd from "@/components/seo/JsonLd";
import { MediaSlot } from "@/components/ui/MediaSlot";
import VisionSection from "@/components/work/Vision";
import { turkishBarIt as c, turkishBarItEyebrow } from "@/lib/case-studies-it";
import { fattoCasePaths, fattoIt, fattoPaths } from "@/lib/fatto";
import { hueFor } from "@/lib/media";
import { absoluteUrl, breadcrumbNode, PERSON_ID } from "@/lib/schema";

/**
 * The Turkish Bar case study in Italian. It follows the layout of app/work/[slug]/page.tsx for the sections
 * this case study has (no demo, automation, chart or comparison table), with Italian labels.
 */
const path = fattoCasePaths.it;
const title = `${c.name}: il caso studio di Fatto!`;

export const metadata: Metadata = {
  title,
  description: c.summary,
  alternates: {
    canonical: path,
    languages: { en: fattoCasePaths.en, it: path, "x-default": fattoCasePaths.en },
  },
  openGraph: {
    type: "article",
    title,
    description: c.summary,
    url: path,
    locale: "it_IT",
    alternateLocale: ["en_US"],
    images: [c.image ?? ""],
  },
};

const thCls = "p-4 text-left text-sm font-semibold";
const tdCls = "p-4 align-top text-[0.9375rem] text-ink-dim";

export default function TurkishBarItPage() {
  const workId = absoluteUrl(`${path}#work`);
  const impact = [
    { k: "Problema", v: c.impact.problem },
    { k: "Psicologia usata", v: c.impact.mechanism },
    { k: "Metodi", v: c.impact.stack.join(" · ") },
    { k: "Risultato", v: c.impact.outcome },
  ];

  return (
    <article lang="it" className="fatto">
      <JsonLd
        nodes={[
          {
            "@type": "WebPage",
            "@id": absoluteUrl(path),
            url: absoluteUrl(path),
            name: title,
            description: c.summary,
            inLanguage: "it",
            about: { "@id": workId },
            author: { "@id": PERSON_ID },
          },
          {
            "@type": "CreativeWork",
            "@id": workId,
            name: c.name,
            alternateName: c.tagline,
            description: c.summary,
            inLanguage: "it",
            url: c.url,
            mainEntityOfPage: absoluteUrl(path),
            image: absoluteUrl(c.image ?? ""),
            keywords: c.keywords.join(", "),
            creator: { "@id": PERSON_ID },
            author: { "@id": PERSON_ID },
            creativeWorkStatus: c.status,
            translationOfWork: { "@id": absoluteUrl(`${fattoCasePaths.en}#work`) },
            about: c.keywords.map((name) => ({ "@type": "Thing", name })),
          },
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: fattoIt.name, path: fattoPaths.it },
            { name: c.name, path },
          ]),
        ]}
      />

      <header className="stage relative overflow-hidden">
        <MediaSlot hue={hueFor(c.slug)} priority className="vignette absolute inset-0" />
        <div aria-hidden="true" className="hero-scrim absolute inset-0 z-[2]" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-36 pb-16 sm:px-10 md:pt-44 md:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <nav aria-label="Percorso" className="text-sm text-ivory-faint">
              <a href="/" className="hover:text-ivory">
                Home
              </a>{" "}
              /{" "}
              <a href={fattoPaths.it} className="hover:text-ivory">
                {fattoIt.name}
              </a>{" "}
              / <span className="text-ivory">{c.name}</span>
            </nav>
            <a
              href={fattoCasePaths.en}
              hrefLang="en"
              lang="en"
              className="rounded-full px-3 py-1 text-sm text-ivory-dim ring-1 ring-ivory/25 transition-colors hover:text-ivory hover:ring-ember"
            >
              Read in English <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="eyebrow mt-8">{turkishBarItEyebrow}</p>
          <h1 className="display mt-5 max-w-[20ch] text-[clamp(2.4rem,5.4vw,4.75rem)]">
            {/* Italian writes lowercase after a colon. */}
            {c.name}: <span className="text-ivory-dim">{c.tagline.charAt(0).toLowerCase() + c.tagline.slice(1)}</span>
          </h1>
          <dl className="mt-10 grid max-w-3xl gap-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-ivory-faint">Ruolo</dt>
              <dd className="mt-1 font-medium">{c.role}</dd>
            </div>
            <div>
              <dt className="text-ivory-faint">Cliente</dt>
              <dd className="mt-1 font-medium">{c.organization}</dd>
            </div>
            <div>
              <dt className="text-ivory-faint">Il numero principale</dt>
              <dd className="mt-1 font-medium">
                {c.cover.metric} — {c.cover.caption}
              </dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={c.url} target="_blank" rel="noopener" className="btn btn-ember">
              Visita turkishbartorino.it ↗
            </a>
            <a href={fattoPaths.it} className="btn btn-ghost">
              Cosa posso fare per il tuo locale
            </a>
          </div>
        </div>
      </header>

      <section className="stage" aria-label={`${c.name}: il sito`}>
        <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 md:pb-24">
          <figure className="overflow-hidden rounded-2xl shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] ring-1 ring-ivory/10">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized asset */}
            <img
              src={c.image}
              alt={`${c.name} — ${c.tagline}`}
              width={1600}
              height={1000}
              className="block h-auto w-full"
            />
          </figure>
        </div>
      </section>

      <section className="paper">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 md:py-28">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="border-l-4 border-ember pl-6 font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-snug font-medium">
                {c.summary}
              </p>
              <h2 className="eyebrow mt-16">Il lavoro in breve</h2>
              <dl className="mt-4">
                {impact.map((row) => (
                  <div key={row.k} className="grid gap-1 border-t border-ink/12 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="font-semibold">{row.k}</dt>
                    <dd className="text-ink-dim">{row.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <aside className="lg:col-span-5">
              <h2 className="eyebrow">I numeri</h2>
              <dl className="mt-4 grid gap-4">
                {c.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col rounded-2xl bg-white/50 p-6 ring-1 ring-ink/10">
                    <dt className="order-2 mt-1 text-sm text-ink-dim">{m.label}</dt>
                    <dd className="order-1 font-serif text-[2.5rem] leading-none font-semibold">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <VisionSection study={c} eyebrow="Perché conta" label="Come funzionano le card sui tavoli" />

      <section className="paper">
        <div className="mx-auto max-w-[1440px] space-y-20 px-5 py-20 sm:px-10 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <h2 className="display text-[clamp(2rem,4vw,3.25rem)] lg:col-span-5">Le scelte che hanno dato forma al lavoro</h2>
            <ul className="space-y-5 lg:col-span-7">
              {c.tradeoffs.map((t) => (
                <li key={t} className="flex gap-4 text-[1.0625rem] text-ink-dim">
                  <span aria-hidden="true" className="mt-[0.8em] h-px w-5 shrink-0 bg-ember-ink" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="display text-[clamp(2rem,4vw,3.25rem)]">Le decisioni, una per una</h2>
            <p className="mt-3 text-ink-dim">
              Ogni decisione, l&rsquo;idea dietro, come è stata messa in pratica e cosa ne è venuto.
            </p>
            <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-ink/10">
              <table className="w-full min-w-[48rem] bg-white/40">
                <thead className="bg-ink/[0.05]">
                  <tr>
                    <th scope="col" className={thCls}>
                      Il problema
                    </th>
                    <th scope="col" className={thCls}>
                      L&rsquo;idea
                    </th>
                    <th scope="col" className={thCls}>
                      Cosa è stato fatto
                    </th>
                    <th scope="col" className={thCls}>
                      Risultato
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {c.decisionLog.map((d) => (
                    <tr key={d.challenge}>
                      <td className={`${tdCls} font-semibold text-ink`}>{d.challenge}</td>
                      <td className={tdCls}>{d.hypothesis}</td>
                      <td className={tdCls}>{d.method}</td>
                      <td className={tdCls}>{d.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-12">
            <h2 className="display text-[clamp(2rem,4vw,3.25rem)] lg:col-span-5">Cosa c&rsquo;è dentro</h2>
            <div className="lg:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {c.featureList.map((f) => (
                  <li key={f} className="rounded-xl bg-white/50 px-4 py-3 text-[0.9375rem] ring-1 ring-ink/10">
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-ink-faint">{c.keywords.join(" · ")}</p>
            </div>
          </div>

          <a href={fattoPaths.it} className="group flex items-center justify-between gap-6 border-t border-ink/15 pt-10">
            <span>
              <span className="eyebrow block">{fattoIt.name}</span>
              <span className="mt-2 block font-serif text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold">
                Vuoi lo stesso per il tuo locale? Ecco cosa posso fare.
              </span>
            </span>
            <span aria-hidden="true" className="text-3xl transition-transform group-hover:translate-x-2">
              →
            </span>
          </a>
        </div>
      </section>

      <Contact
        title="Hai un bar, un caffè o un negozio? Raccontami."
        subject={`${fattoIt.name}: ${c.name}`}
        band={fattoIt.contact.band}
        label={fattoIt.contact.label}
        button={fattoIt.contact.button}
        note={fattoIt.contact.note}
      />
    </article>
  );
}
