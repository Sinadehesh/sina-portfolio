// Draws a customer's card: on their own phone (card-page.js) and on the phone
// of the example (card-try.js). The drawing comes with the page, in a
// <template> (cards/src/art.js). Here it gets the right state, and it moves
// when something happens: a plate slides on, a window lights up, the car sets
// off towards the next job.

import { wayThere } from "./card.js";
import { fill, dayName } from "./message.js";

const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const cap = (x) => x.slice(0, 1).toUpperCase() + x.slice(1);
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const TICK = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>';
/** One of two or three sentences: one, more (or none, one, more). */
const pick = (list, n) => list[Math.min(list.length - 1, list.length === 2 ? n - 1 : n)] ?? list[0];

// ---------- a car's drawing, from how the garage wrote it ----------

const PAINT = [
  ["#f6f8fb", /bianc|white/], ["#39404d", /ner[ao]|black/], ["#d63a3a", /ross|red\b|bordeaux/], ["#2f6fd0", /\bblu\b|blue/], ["#7fb8ee", /azzurr|celest/], ["#aab4c0", /grigi|gr[ea]y|argent|silver/],
  ["#3f9d62", /verd|green/], ["#ffd100", /giall|yellow/], ["#f08a24", /aranci|orange/], ["#8a5a3c", /marron|brown/], ["#dccbb0", /beige|sabbia/],
];
const SMALL = /\b(panda|500|smart|twingo|up|aygo|c1|108|picanto|i10|ypsilon|topolino|spark)\b/;
const LONG = /\b(sw|station|wagon|touring|avant|variant|estate|suv|duster|dobl[oò]|kangoo|berlingo|multipla|tiguan|qashqai|sportage|tucson|compass|renegade|captur|puma|kuga|q[2-8]|x[1-6])\b/;

const LOOK = {
  /** So many plates on the bar; with a reward waiting the bar is full, and goes up. */
  gym(svg, card, goal) {
    const n = card.ready ? goal : card.n;
    const plates = [...svg.querySelectorAll(".plate")];
    clearTimeout(svg.later);
    const load = () => plates.forEach((p, i) => p.classList.toggle("in", i < n));
    const lift = () => svg.classList.toggle("full", Boolean(card.ready));
    if (svg.classList.contains("full") && !card.ready) {
      lift(); // first down, then the plates come off
      svg.later = setTimeout(load, calm() ? 0 : 700);
    } else {
      load();
      svg.later = setTimeout(lift, card.ready && !calm() && svg.live ? 900 : 0);
    }
  },
  /** One lit window for each stay; whoever comes back finds all of them lit. */
  hotel(svg, card) {
    for (const win of svg.querySelectorAll(".win")) win.classList.toggle("lit", Boolean(card.ready) || Number(win.dataset.i) < card.n);
    svg.classList.toggle("full", Boolean(card.ready));
  },
  /** The car, so far along the road, and the sign with the next job. */
  garage(svg, { car, next }, w, today) {
    const name = car.toLowerCase();
    svg.classList.add(SMALL.test(name) ? "city" : LONG.test(name) ? "wagon" : "hatch");
    svg.style.setProperty("--car", (PAINT.find(([, words]) => words.test(name)) || PAINT[0])[0]);
    const [first] = next;
    svg.querySelector(".sign").classList.toggle("empty", !first);
    svg.classList.toggle("soon", Boolean(first) && first.month <= today.slice(0, 7));
    svg.querySelector(".what").textContent = first ? w.kinds[first.kind].toUpperCase() : "";
    svg.querySelector(".when").textContent = first ? monthIn(first.month, w.locale) : "";
    const go = svg.querySelector(".go");
    const to = Math.round((first ? wayThere(first, today) : 0) * 275);
    const from = svg.at ?? to;
    svg.at = to;
    go.setAttribute("transform", `translate(${to} 0)`);
    if (from === to || calm() || !go.animate) return;
    // Ahead: it drives on. Back at the start: into the workshop, and out again on the new road.
    const at = (x) => ({ transform: `translate(${x - to}px,0)` });
    if (to > from) go.animate([at(from), at(to)], { duration: 1600, easing: "ease-in-out" });
    else go.animate([{ ...at(from), offset: 0 }, { ...at(470), offset: 0.45, easing: "step-end" }, { ...at(-260), offset: 0.46, easing: "ease-out" }, { ...at(to), offset: 1 }], { duration: 2200, easing: "ease-in" });
  },
};
const monthIn = (month, locale) => new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${month}-15T12:00:00Z`));

/**
 * el:    the page, or the screen of the example's phone
 * art:   the <template> with the drawing
 * w:     cardWords(trade, lang)
 * gift, goal, name:  the reward, how many visits it takes, the business
 * links: { privacy, ask: (about) => the address that opens WhatsApp }; the example has none
 *        about: what the message is about, { code } or { code, car, kind }
 * tip:   say how to put the card on the phone's screen; not when it was opened from there
 * on:    { name(text) -> an error or "", drop(), home(open), again(), ask() }
 */
export function cardFace(el, { trade, art, w, gift = "", goal = 0, name, links = {}, tip = true, on = {} }) {
  const all = { gift, goal, name };
  const say = (text, more = {}) => esc(fill(text, { ...all, ...more }));
  const $ = (s) => el.querySelector(s);
  let now = null; // the card on the screen
  let asking = false; // "delete it?" is on the screen
  let homeOpen = false;

  const drawing = () => `<div class="m-art" aria-hidden="true">${art.innerHTML}</div>`;
  const foot = () => (links.privacy ? `<p class="m-foot"><a href="${esc(links.privacy)}">${esc(w.privacy)}</a></p>` : "");
  const frame = (kind, inside) => {
    el.className = `m-page ${kind}`;
    el.innerHTML = `<p class="m-top">${esc(name)}</p>${inside}`;
  };
  const put = (id, html) => {
    const box = $(`#${id}`);
    if (box && box.shown !== html) box.innerHTML = box.shown = html;
  };

  // ---------- the text beside each drawing ----------

  const button = (about, cls = "btn") => (links.ask ? `<a class="${cls}" href="${esc(links.ask({ ...about, code: `${about.code.slice(0, 4)} ${about.code.slice(4)}` }))}" target="_blank" rel="noopener">${esc(w.ask)}</a>` : `<button type="button" class="${cls}" data-m="ask">${esc(w.ask)}</button>`);

  const TEXT = {
    gym: ({ n, ready }) =>
      ready
        ? `<p class="m-won">${esc(w.won.h)}</p><p class="m-gift">${say(cap(gift))}</p><p class="m-line">${esc(w.won.show)}${ready > 1 ? ` ${say(w.won.more, { n: ready })}` : ""}</p>${n ? `<p class="m-line">${n} ${say(w.of[0])}</p>` : ""}`
        : `<p class="m-num"><b>${n}</b> ${say(w.of[0])}</p><p class="m-line">${say(n ? pick(w.left, goal - n) : w.left[0], { n: goal - n })}</p>`,
    hotel: ({ n, ready, code }) =>
      `${ready ? `<p class="m-won">${esc(w.won.h)}</p>` : `<p class="m-num"><b>${n}</b> ${esc(pick(w.of, n))}</p>`}
<div class="m-tag${ready ? " now" : ""}"><span>${esc(ready ? w.now : w.tag)}</span><b>${say(cap(gift))}</b></div>
${ready ? `<p class="m-line">${esc(w.won.show)}</p>` : `${button({ code })}<p class="m-line">${esc(w.left[0])}</p>`}`,
  };
  const day = (d) => dayName(d, w.locale, "date");
  const dayYear = (d) => new Intl.DateTimeFormat(w.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${d}T12:00:00Z`));

  function carText({ car, next, jobs }, card) {
    const [first, ...later] = next;
    const due = first && first.month <= card.today.slice(0, 7);
    const line = (j) => `${esc(w.kinds[j.kind])}, ${esc(monthIn(j.month, w.locale))}`;
    return `${first ? `<p class="m-next"><span>${esc(due ? w.soon : w.next)}</span><b>${line(first)}</b></p>${button({ code: card.code, car, kind: first.kind }, due ? "btn" : "btn line")}` : `<p class="m-line">${esc(w.calm)}</p>`}
${later.length ? `<ul class="m-later">${later.map((j) => `<li>${line(j)}</li>`).join("")}</ul>` : ""}
<h3>${esc(w.done)}</h3><ul class="m-jobs">${jobs.map((j) => `<li><b>${esc(w.kinds[j.kind])}</b><span>${esc(dayYear(j.date))}${j.km === null ? "" : `, ${esc(new Intl.NumberFormat(w.locale).format(j.km))} km`}</span>${j.note ? `<p>${esc(j.note)}</p>` : ""}</li>`).join("")}</ul>`;
  }

  // ---------- what stands below every card ----------

  const more = (card) =>
    `${w.days && card.days?.length ? `<p class="m-days"><b>${esc(w.days)}</b> ${card.days.map((d) => `<span>${esc(day(d))}</span>`).join(" ")}</p>` : ""}
${tip ? `<details class="m-home"${homeOpen ? " open" : ""}><summary>${esc(w.home.h)}</summary><p>${esc(w.home.ios)}</p><p>${esc(w.home.android)}</p>${links.privacy ? `<p>${esc(w.home.own)}</p>` : ""}</details>` : ""}
${asking ? `<div class="m-sure"><p>${esc(w.drop.sure)}</p><div class="acts"><button type="button" class="btn small" data-m="drop">${esc(w.yes)}</button><button type="button" class="btn small line" data-m="keep">${esc(w.no)}</button></div></div>` : `<button type="button" class="m-drop" data-m="sure">${esc(w.drop.go)}</button>`}`;

  function draw(card, done) {
    const fresh = !now || now.code !== card.code;
    const key = (c) => c.car.toLowerCase();
    if (trade === "garage") {
      // A drawing for each car: when a car is new the page is made again.
      if (fresh || now.cars.length !== card.cars.length) {
        frame("m-garage", `<h1>${esc(w.title)}</h1><p class="m-name">${esc(card.name)}</p><p class="m-said" id="m-said" role="status"></p>
${card.cars.length ? "" : `<div class="m-card">${drawing()}<p class="m-line">${esc(w.empty)}</p></div>`}<div id="m-cars"></div><section class="m-more" id="m-more"></section>${foot()}`);
      }
      const box = $("#m-cars");
      card.cars.forEach((c, i) => {
        let part = [...box.children].find((x) => x.car === key(c));
        if (!part) {
          part = Object.assign(document.createElement("section"), { className: "m-card", car: key(c), innerHTML: `<h2>${esc(c.car)}</h2>${drawing()}<div class="m-txt"></div>` });
        }
        if (box.children[i] !== part) box.insertBefore(part, box.children[i] || null);
        LOOK.garage(part.querySelector("svg"), c, w, card.today);
        const text = part.querySelector(".m-txt");
        const html = carText(c, card);
        if (text.shown !== html) text.innerHTML = text.shown = html;
      });
      if (!card.cars.length) LOOK.garage($("svg"), { car: "", next: [] }, w, card.today);
    } else {
      if (fresh) frame(`m-${trade}`, `<h1>${esc(card.name)}</h1><section class="m-card">${drawing()}<p class="m-said" id="m-said" role="status"></p><div class="m-txt" id="m-txt"></div></section><section class="m-more" id="m-more"></section>${foot()}`);
      const svg = $(".m-art svg");
      if (fresh) {
        // As it was before this visit; the new plate or window then arrives on the screen.
        const before = done === "won" ? { ...card, ready: 0, n: trade === "gym" ? goal - 1 : card.n - 1 } : done === "new" ? { ...card, n: card.n - 1 } : card;
        svg.classList.add("still");
        for (const shape of el.querySelectorAll("[data-i]")) shape.style.setProperty("--i", shape.dataset.i);
        LOOK[trade](svg, before, goal);
        void svg.getBoundingClientRect();
        svg.classList.remove("still");
        svg.live = Boolean(done);
      } else svg.live = true;
      LOOK[trade](svg, card, goal);
      put("m-txt", TEXT[trade](card));
    }
    put("m-more", more(card));
  }

  el.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-m]");
    if (!b) return;
    if (b.dataset.m === "ask") return on.ask?.();
    if (b.dataset.m === "again") return on.again?.();
    if (b.dataset.m === "drop") return on.drop?.();
    asking = b.dataset.m === "sure";
    put("m-more", more(now));
    $(asking ? '[data-m="keep"]' : '[data-m="sure"]')?.focus();
  });
  el.addEventListener("toggle", (e) => {
    if (!e.target.matches(".m-home")) return;
    if (homeOpen === e.target.open) return;
    homeOpen = e.target.open;
    $("#m-more").shown = more(now); // it already looks like this
    on.home?.(homeOpen);
  }, true);
  el.addEventListener("submit", async (e) => {
    e.preventDefault();
    const [b, wrong] = [$("form .btn"), $("form .missing")];
    if (b.disabled) return;
    b.disabled = true;
    const error = await on.name?.($("#m-in").value);
    if (!error) return;
    b.disabled = false;
    wrong.textContent = w.errors[error] || w.errors.what;
    $("#m-in").focus();
  });

  return {
    /** done: what has just happened ("new", "again", "stay", "won"), or nothing. text: another sentence to show with the card. */
    show(card, done = "", text = "") {
      if (now?.code !== card.code) asking = homeOpen = false;
      draw(card, done);
      now = card;
      const said = text || w.said?.[done] || (done || card.ready || !card.here ? "" : w.here) || "";
      put("m-said", said ? `${text ? "" : TICK}${esc(said)}` : "");
    },
    /** The first time: only a name is needed. */
    form() {
      now = null;
      frame(`m-${trade} m-new`, `${drawing()}<form class="m-form" novalidate><h1>${esc(w.form.h)}</h1><p>${say(w.form.p)}</p><div class="f"><label for="m-in">${esc(w.name)}</label><input id="m-in" autocomplete="name" autocapitalize="words" maxlength="40"></div><p class="missing" role="alert"></p><button class="btn">${esc(w.form.go)}</button><p class="m-small">${esc(w.form.other)}</p></form>${foot()}`);
    },
    /** No card to show: none, door (an old code), link (an old link), gone (deleted), net or what (a problem). */
    empty(kind) {
      now = null;
      const text = { none: w.none.p, door: w.door || w.none.p, link: w.link, gone: "" }[kind] ?? (w.errors[kind] || w.errors.what);
      const title = { none: w.none.h, door: w.none.h, link: w.none.h, gone: w.drop.done }[kind] || "";
      const trouble = ["net", "what"].includes(kind);
      frame(`m-${trade} m-none`, `${drawing()}<div class="m-form">${title ? `<h1>${esc(title)}</h1>` : ""}${text ? `<p>${esc(text)}</p>` : ""}${trouble ? `<button type="button" class="btn" data-m="again">${esc(w.retry)}</button>` : ""}</div>${foot()}`);
      if (trade === "garage") LOOK.garage($("svg"), { car: "", next: [] }, w, "");
    },
    get card() {
      return now;
    },
  };
}
