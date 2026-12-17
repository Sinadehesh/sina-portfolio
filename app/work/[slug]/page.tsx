import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Contact from "@/components/home/Contact";
import JsonLd from "@/components/seo/JsonLd";
import AutoVideo from "@/components/ui/AutoVideo";
import { MediaSlot } from "@/components/ui/MediaSlot";
import CaseViz from "@/components/work/CaseViz";
import AutomationSection from "@/components/work/Automation";
import InvestmentSection from "@/components/work/Investment";
import VisionSection from "@/components/work/Vision";
import ArticleCard from "@/components/insights/ArticleCard";
import { getArticles } from "@/lib/articles";
import { italianCaseStudyPaths } from "@/lib/case-studies-it";
import { getCaseStudy, personalInfo, publishedCaseStudies } from "@/lib/content";
import { hueFor, videoFiles, workVideo } from "@/lib/media";
import { playPath } from "@/lib/play";
import { breadcrumbNode, caseStudyNode, caseStudyPageNode, caseStudyPath } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedCaseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  const title = `${c.name} case study: ${c.tagline} | ${personalInfo.name}`;
  const italian = italianCaseStudyPaths[c.slug];
  return {
    title,
    description: c.summary,
    alternates: {
      canonical: caseStudyPath(c.slug),
      ...(italian
        ? { languages: { en: caseStudyPath(c.slug), it: italian, "x-default": caseStudyPath(c.slug) } }
        : {}),
    },
    openGraph: { type: "article", title, description: c.summary, url: caseStudyPath(c.slug) },
  };
}

const thCls = "p-4 text-left text-sm font-semibold";
const tdCls = "p-4 align-top text-[0.9375rem] text-ink-dim";

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const seeAlso = c.seeAlso ? getCaseStudy(c.seeAlso.slug) : undefined;
  const italian = italianCaseStudyPaths[c.slug];
  const index = publishedCaseStudies.findIndex((s) => s.slug === c.slug);
  const next = publishedCaseStudies[(index + 1) % publishedCaseStudies.length];
  const writing = getArticles()
    .filter((a) => a.caseStudies.includes(c.slug))
    .slice(0, 3);
  const impact = [
    { k: "Problem", v: c.impact.problem },
    { k: "Psychology used", v: c.impact.mechanism },
    { k: "Methods", v: c.impact.stack.join(" · ") },
    { k: "Outcome", v: c.impact.outcome },
  ];

  return (
    <article>
      <JsonLd
        nodes={[
          caseStudyPageNode(c),
          caseStudyNode(c),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: c.name, path: caseStudyPath(c.slug) },
          ]),
        ]}
      />

      {/* Header */}
      <header className="stage relative overflow-hidden">
        {/* With gameplay clips right below, the header stays calm instead of playing the loop behind the title. */}
        <MediaSlot
          video={c.demo ? undefined : workVideo(c.slug)}
          hue={hueFor(c.slug)}
          priority
          className="vignette absolute inset-0"
        />
        <div aria-hidden="true" className="hero-scrim absolute inset-0 z-[2]" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-36 pb-16 sm:px-10 md:pt-44 md:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <nav aria-label="Breadcrumb" className="text-sm text-ivory-faint">
              <a href="/" className="hover:text-ivory">
                Home
              </a>{" "}
              /{" "}
              <a href="/work" className="hover:text-ivory">
                Work
              </a>{" "}
              / <span className="text-ivory">{c.name}</span>
            </nav>
            {italian && (
              <a
                href={italian}
                hrefLang="it"
                lang="it"
                className="rounded-full px-3 py-1 text-sm text-ivory-dim ring-1 ring-ivory/25 transition-colors hover:text-ivory hover:ring-ember"
              >
                Leggi in italiano <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
          <p className="eyebrow mt-8">
            {c.category} · {c.status}
          </p>
          <h1 className="display mt-5 max-w-[20ch] text-[clamp(2.4rem,5.4vw,4.75rem)]">
            {c.name}: <span className="text-ivory-dim">{c.tagline}</span>
          </h1>
          <dl className="mt-10 grid max-w-3xl gap-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-ivory-faint">Role</dt>
              <dd className="mt-1 font-medium">{c.role}</dd>
            </div>
            <div>
              <dt className="text-ivory-faint">Client / context</dt>
              <dd className="mt-1 font-medium">{c.organization}</dd>
            </div>
            <div>
              <dt className="text-ivory-faint">Headline figure</dt>
              <dd className="mt-1 font-medium">
                {c.cover.metric} — {c.cover.caption}
              </dd>
            </div>
          </dl>
          {c.inDevelopment && (
            <p className="mt-10 flex max-w-[60ch] items-start gap-3 text-ivory-dim">
              <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
              {c.inDevelopment.note}
            </p>
          )}
          <div className={`${c.inDevelopment ? "mt-6" : "mt-10"} flex flex-wrap gap-3`}>
            {c.inDevelopment && (
              <a
                href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(`About ${c.name}`)}`}
                className="btn btn-ember"
              >
                Email me about {c.name}
              </a>
            )}
            {c.play && (
              <a href={playPath(c.slug)} className="btn btn-ember">
                ▶ Play {c.name} here
              </a>
            )}
            {c.url && (
              <a href={c.url} target="_blank" rel="noopener" className={c.play ? "btn btn-ghost" : "btn btn-ember"}>
                {c.play
                  ? "Open it on its own ↗"
                  : c.category === "Game"
                    ? "Play in your browser ↗"
                    : "Open the live product ↗"}
              </a>
            )}
            {c.googlePlay?.map((g) => (
              <a key={g.url} href={g.url} target="_blank" rel="noopener" className="btn btn-ghost">
                {g.label} on Google Play ↗
              </a>
            ))}
          </div>
          {seeAlso && c.seeAlso && (
            <p id={c.automation ? undefined : "automation"} className="mt-8 scroll-mt-28">
              <a href={caseStudyPath(seeAlso.slug)} className="link-arrow font-semibold text-ivory hover:text-ember-bright">
                {c.seeAlso.label}
              </a>
            </p>
          )}
          {/* A case page whose automation is one part of the story (Optimolds) links down to that section. */}
          {c.automation && !c.seeAlso && (
            <p className="mt-8">
              <a href="#automation" className="link-arrow font-semibold text-ivory hover:text-ember-bright">
                {c.automation.title}
              </a>
              {c.automation.status && (
                <span className="mt-1 block text-sm text-ivory-faint sm:mt-0 sm:ml-3 sm:inline">{c.automation.status}</span>
              )}
            </p>
          )}
        </div>
      </header>

      {c.demo ? (
        <section className="stage" aria-labelledby="demo-heading">
          <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 md:pb-24">
            <div className="flex flex-wrap items-end justify-between gap-6 border-t border-ivory/15 pt-8">
              <div>
                <p className="eyebrow">See it in action</p>
                <h2 id="demo-heading" className="display mt-4 text-[clamp(2rem,4vw,3.25rem)]">
                  {c.name}, {c.category === "Game" ? "playing" : "in use"}
                </h2>
              </div>
              {c.play && (
                <a href={playPath(c.slug)} className="btn btn-ember">
                  ▶ Play {c.name} here
                </a>
              )}
            </div>
            <ul
              className={`mx-auto mt-10 grid gap-4 sm:gap-10 ${
                c.demo.length > 1 ? "max-w-[44rem] grid-cols-2" : "max-w-[19rem] grid-cols-1 sm:max-w-[21rem]"
              }`}
            >
              {c.demo.map((d) => {
                const body = (
                  <>
                    <span className="relative block aspect-[9/16] overflow-hidden rounded-[1.6rem] border-[6px] border-charcoal-600 bg-charcoal-900 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] ring-1 ring-ivory/10 transition-transform duration-500 group-hover:-translate-y-1 sm:rounded-[2.2rem] sm:border-[8px]">
                      <AutoVideo
                        {...videoFiles(d.src)}
                        poster={d.poster}
                        label={`${c.name}: ${d.title}`}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </span>
                    <span className="mt-4 block font-serif text-[1.15rem] font-semibold sm:text-[1.35rem]">{d.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ivory-dim">{d.caption}</span>
                  </>
                );
                return (
                  <li key={d.src}>
                    {c.play ? (
                      <a href={playPath(c.slug)} data-cursor="Play" aria-label={`Play ${c.name}`} className="group block">
                        {body}
                      </a>
                    ) : (
                      body
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : c.image && (
        <section className="stage" aria-label={`${c.name} screenshot`}>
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
      )}

      {/* Answer-first summary + impact */}
      <section className="paper">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 md:py-28">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="border-l-4 border-ember pl-6 font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-snug font-medium">
                {c.summary}
              </p>
              <h2 className="eyebrow mt-16">Executive impact summary</h2>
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
              <h2 className="eyebrow">Key numbers</h2>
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

      {c.automation && <AutomationSection study={c} />}

      {c.vision && <VisionSection study={c} />}

      {c.investment && <InvestmentSection study={c} inv={c.investment} />}

      {/* Interactive chart */}
      {c.viz && (
        <section className="stage" aria-labelledby="viz-heading">
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 md:py-28">
            <p className="eyebrow">Interactive</p>
            <h2 id="viz-heading" className="display mt-4 mb-12 text-[clamp(2rem,4.4vw,3.5rem)]">
              See how {c.name} works
            </h2>
            <CaseViz kind={c.viz} />
          </div>
        </section>
      )}

      {/* Comparison, trade-offs, decision log, features */}
      <section className="paper">
        <div className="mx-auto max-w-[1440px] space-y-20 px-5 py-20 sm:px-10 md:py-28">
          {c.benchmarks && (
            <div>
              <h2 className="display text-[clamp(2rem,4vw,3.25rem)]">
                How does {c.name} compare with{" "}
                {c.benchmarks
                  .filter((b) => b.name !== c.name)
                  .map((b) => b.name)
                  .join(" and ")}
                ?
              </h2>
              <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-ink/10">
                <table className="w-full min-w-[36rem] bg-white/40">
                  <thead className="bg-ink/[0.05]">
                    <tr>
                      <th scope="col" className={thCls}>
                        Product
                      </th>
                      <th scope="col" className={thCls}>
                        Strength
                      </th>
                      <th scope="col" className={thCls}>
                        Gap
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {c.benchmarks.map((b) => (
                      <tr key={b.name} className={b.name === c.name ? "bg-ember/10" : ""}>
                        <th scope="row" className={`${thCls} align-top`}>
                          {b.name}
                        </th>
                        <td className={tdCls}>{b.strength}</td>
                        <td className={tdCls}>{b.gap}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="grid gap-12 lg:grid-cols-12">
            <h2 className="display text-[clamp(2rem,4vw,3.25rem)] lg:col-span-5">Trade-offs that shaped {c.name}</h2>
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
            <h2 className="display text-[clamp(2rem,4vw,3.25rem)]">Decision log</h2>
            <p className="mt-3 text-ink-dim">
              Each decision, the hypothesis behind it, how it was tested, and what came of it.
            </p>
            <div className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-ink/10">
              <table className="w-full min-w-[48rem] bg-white/40">
                <thead className="bg-ink/[0.05]">
                  <tr>
                    <th scope="col" className={thCls}>
                      Challenge
                    </th>
                    <th scope="col" className={thCls}>
                      Hypothesis
                    </th>
                    <th scope="col" className={thCls}>
                      Method
                    </th>
                    <th scope="col" className={thCls}>
                      Outcome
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
            <h2 className="display text-[clamp(2rem,4vw,3.25rem)] lg:col-span-5">Key features</h2>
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

          {writing.length > 0 && (
            <div>
              <h2 className="display text-[clamp(2rem,4vw,3.25rem)]">Writing that draws on {c.name}</h2>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {writing.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </div>
          )}

          <a
            href={caseStudyPath(next.slug)}
            className="group flex items-center justify-between gap-6 border-t border-ink/15 pt-10"
          >
            <span>
              <span className="eyebrow block">Next case study</span>
              <span className="mt-2 block font-serif text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold">
                {next.name}: {next.tagline}
              </span>
            </span>
            <span aria-hidden="true" className="text-3xl transition-transform group-hover:translate-x-2">
              →
            </span>
          </a>
        </div>
      </section>

      {c.inDevelopment ? (
        <Contact title={`Want to know more about ${c.name}, or to fund it? Email me.`} subject={`About ${c.name}`} />
      ) : (
        <Contact title={`Need ${c.category === "Research" ? "research" : "work"} like ${c.name} on your team?`} />
      )}
    </article>
  );
}
