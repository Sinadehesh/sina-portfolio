// The cards' part of the staff's page (desk.js).
//
//   gyms and hotels   who scanned the code today, whose reward is waiting,
//                     everyone's card, and the code to hang at the entrance
//   garages           a job goes into a customer's service book, and the books
//
// What a card is and what the rules are stands in card.js, the words in
// card-desk-text.js. In the example (card-try.js) nobody has another phone, so
// the buttons that need one are left out.

import { plusDays } from "./when.js";
import { dayName, fill } from "./message.js";
import { JOBS, AGAIN, plusMonths } from "./card.js";
import { cardWords } from "./card-text.js";
import { cardDesk } from "./card-desk-text.js";
import { $, $$, esc, cfg, trade, t, ICON, today, put, head, button, small, field, input, chips, value, none, some, say, qrPicture, copyLink, twice } from "./desk-kit.js";

let page; // the page around this part: what the server said last (page.v), and how to ask for something

const book = trade === "garage";
const w = cardDesk(cfg.lang, trade);
const { goal } = cfg.card;
const giftIn = (lang) => cfg.card.gift[lang] || cfg.card.gift.it || "";
const words = (text, more = {}) => fill(text, { goal, gift: giftIn(cfg.lang), ...more });

// ---------- what this part remembers ----------

let old = null; // what was on today's list before, to show what is new
let shown = ""; // for which version of the page the search ran last
let found = []; // the cards on the list
let sure = ""; // the card we are asking "delete it?" about
let unfolded = []; // garages: the books whose work is open on the list
let code = null; // a code for one customer's phone: { code, name, link, qr, got }
let door = null; // the code at the entrance: { link, qr, ask }
const form = { who: null, kind: "", next: null, known: [] }; // garages: whose book, which job, the month if someone chose it, and who may have a book already

const card = (id) => [...found, ...form.known].find((c) => c.code === id);
const dayOf = (date) => dayName(date, t.locale, "date");
const dayYear = (date) => new Intl.DateTimeFormat(t.locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
const monthOf = (month) => new Intl.DateTimeFormat(t.locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${month}-15T12:00:00Z`));
const kinds = book ? cardWords(trade, cfg.lang).kinds : {};
/** In the example the form is for the customer whose phone is on the screen: the book written last. */
const atHand = () => (cfg.demo && page.v.cards.last[0]) || null;

/** Does it. What went wrong is said here: these errors have words of their own. */
async function act(what, data, tell = true) {
  const got = await page.act(what, data, false);
  if (got.error && tell) say(wrong(got.error));
  return got;
}
const wrong = (error) => w.errors[error] || t.errors[error] || t.errors.what;

// ---------- gyms and hotels: today ----------

const count = (n) => words(w.n[Math.min(n, 2)], { n });

function row(e) {
  const gift = e.kind === "gift";
  const tag = gift ? w.given : e.won ? w.won : "";
  const name = words(w.undo, { name: e.name });
  return `<li class="d-row bare${gift || e.won ? " s-yes" : ""}${old && !old.has(e.id) ? " hit" : ""}"><span class="d-who"><b>${esc(e.name)}</b>${gift ? "" : `<span>${esc(count(e.won && trade === "gym" ? goal : e.n))}</span>`}</span>${tag ? `<em class="d-tag">${esc(tag)}</em>` : ""}<span class="d-tools">${small("k-undo", ICON.close, name, { id: e.id, name: e.name })}</span></li>`;
}

function dayBox() {
  const list = page.v.cards.day;
  const n = list.filter((e) => e.kind === "visit").length;
  return `${head(n ? `${w.h}: ${n}` : w.h, "k-day-h")}${list.length ? some(list.map(row), 10) : none(w.empty)}`;
}

/** Whoever has a reward waiting stands at the top of the page until it was given. */
const news = () => page.v.cards.ready.map((c) => ({ kind: "gift", text: words(w.ready, { name: c.name }), done: button("k-give", ICON.tick + esc(w.give), { code: c.code, name: c.name }) }));

// ---------- the list of cards, and of books ----------

const actions = (c) => {
  const data = { code: c.code };
  return `<span class="acts">${book ? button("k-for", ICON.plus + esc(w.newJob), data, "btn small line") : c.here ? `<span class="k-here">${ICON.tick}${esc(w.isHere)}</span>` : button("k-came", esc(w.here), data, "btn small line")}${cfg.demo ? "" : button("k-key", esc(w.phone), data, "btn small line")}${button("k-ask", esc(w.remove), data, "d-link")}</span>`;
};
const asking = (c) => `<li class="d-sure"><p>${esc(words(w.sure, { name: c.name }))}</p><div class="acts">${button("k-drop", esc(w.yes), { code: c.code })}${button("k-keep", esc(w.no), { code: c.code }, "btn small line")}</div></li>`;

const cardLine = (c) => `<li><span class="d-who"><b>${esc(c.name)}</b><span>${esc([count(c.n), c.here ? "" : words(w.last, { day: dayOf(c.last) })].filter(Boolean).join(", "))}</span></span>${actions(c)}</li>`;

function bookLine(c) {
  const jobs = c.cars.flatMap((x) => x.jobs.map((j) => ({ ...j, car: x.car }))).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  const cars = c.cars.map((x) => `<span>${esc(x.car)}${x.next[0] ? `<br>${esc(words(w.nextIn, { kind: kinds[x.next[0].kind], month: monthOf(x.next[0].month) }))}` : ""}</span>`).join("");
  const line = (j) => `<li class="d-row bare"><span class="d-who"><b>${esc(kinds[j.kind])}</b><span>${esc([dayYear(j.date), j.km === null ? "" : `${new Intl.NumberFormat(t.locale).format(j.km)} km`, c.cars.length > 1 ? j.car : ""].filter(Boolean).join(", "))}${j.note ? `<br>${esc(j.note)}` : ""}</span></span><span class="d-tools">${small("k-undo", ICON.close, words(w.line, { kind: kinds[j.kind].toLowerCase(), day: dayYear(j.date) }), { id: j.id, name: c.name })}</span></li>`;
  return `<li class="k-book" data-code="${esc(c.code)}"><span class="d-who"><b>${esc(c.name)}</b>${cars}${c.phone ? "" : `<em class="k-shut">${esc(w.closed)}</em>`}</span>${actions(c)}<details class="d-more"${unfolded.includes(c.code) ? " open" : ""}><summary>${esc(w.more)} <span>${jobs.length}</span></summary><ul class="d-rows">${jobs.map(line).join("")}</ul></details></li>`;
}

const list = () =>
  found.length
    ? `${value("k-who") ? "" : `<p class="small">${esc(w.latest)}</p>`}<ul class="d-people">${found.map((c) => (c.code === sure ? asking(c) : book ? bookLine(c) : cardLine(c))).join("")}</ul>`
    : none(value("k-who") ? w.none : w.empty || words(w.total, { n: 0 }));

/** Draws the list again; what was open stays open. */
function drawList() {
  unfolded = $$("#k-list details[open]").map((d) => d.closest("li").dataset.code);
  put("k-list", list());
}

async function search() {
  const text = value("k-who");
  // The books written in last came along with the page.
  const got = book && !text ? page.v.cards.last : await page.api.find(text, "card");
  if (text !== value("k-who")) return; // they typed on while we were looking
  found = got;
  drawList();
}

// ---------- a code for one customer's phone ----------

function codePanel() {
  if (code.got) return `<div class="d-code got"><span class="d-sign">${ICON.tick}</span>${head(words(w.qr.got, { name: code.name }), "k-code-h")}${button("k-close", esc(t.qr.close))}</div>`;
  return `<div class="d-code">${head(words(w.qr.h, { name: code.name }), "k-code-h")}<p>${esc(w.qr.p)}</p>${qrPicture(code.qr)}<p class="d-wait">${esc(w.wait)}</p><div class="acts">${button("k-copy", esc(t.qr.copy), {}, "btn small line")}${button("k-close", esc(t.qr.close), {}, "btn small line")}</div></div>`;
}

async function showCode(id, name) {
  const got = await act("card-key", { code: id });
  if (got.error) return;
  code = { code: id, name, ...got };
  $("#k-box").open = true;
  drawCode();
  $("#k-code-h").focus({ preventScroll: true });
  $("#k-code").scrollIntoView({ block: "nearest" });
}
function drawCode() {
  $("#k-code").hidden = !code;
  $("#k-find").hidden = Boolean(code);
  if (code) put("k-code", codePanel());
}

/** Has the customer's phone opened it? */
async function look() {
  const mine = code;
  const c = (await page.api.find(mine.code, "card")).find((x) => x.code === mine.code);
  if (code !== mine || !c?.phone) return;
  code.got = true;
  drawCode();
}

// ---------- the code at the entrance ----------

function doorBox() {
  if (!door) return "";
  const ask = `<div class="d-sure"><p>${esc(w.door.sure)}</p><div class="acts">${button("k-fresh", esc(w.door.yes))}${button("k-stay", esc(w.door.no), {}, "btn small line")}</div></div>`;
  return `<div class="d-code">${qrPicture(door.qr)}<p>${esc(w.door.p)}</p>${door.ask ? ask : `<div class="acts">${button("k-print", esc(w.door.print))}${cfg.demo ? "" : button("k-change", esc(w.door.fresh), {}, "btn small line")}</div>`}</div>`;
}
async function openDoor(fresh = false) {
  const got = await act("card-door", { fresh });
  if (got.error) return;
  door = got;
  put("k-sign", doorBox());
  if (fresh) say(w.door.done);
}

/** The sheet for the wall. Only the printer sees it (desk.css). */
function poster() {
  const sign = (lang) => fill(cardDesk(lang, trade).sign.p, { goal, gift: giftIn(lang) });
  const it = cardDesk("it", trade).sign;
  const sheet = $(".d-poster") || document.body.appendChild(Object.assign(document.createElement("section"), { className: "d-poster", lang: "it" }));
  sheet.innerHTML = `<p>${esc(cfg.name)}</p><h1>${esc(it.h)}</h1><p>${esc(sign("it"))}</p>${qrPicture(door.qr)}<p><b>${esc(it.how)}</b></p>${cfg.card.gift.en ? `<p lang="en">${esc(`${sign("en")} ${cardDesk("en", trade).sign.how}`)}</p>` : ""}`;
}

// ---------- garages: writing a job into a book ----------

const nextFor = (kind) => (AGAIN[kind] ? plusMonths((value("k-date") || today()).slice(0, 7), AGAIN[kind]) : "");

function drawForm() {
  const { who } = form;
  const cars = who?.cars.map((c) => c.car) || [];
  const months = Array.from({ length: 48 }, (_, i) => plusMonths(today().slice(0, 7), i + 1));
  $("#k-form").shown = ""; // a new form every time: nothing typed for one customer stays for the next
  put("k-form", `${head(w.h, "k-form-h")}<form id="k-job" class="d-form" novalidate>
${who ? `<p class="d-for"><b>${esc(words(w.forWho, { name: who.name }))}</b>${button("k-other", esc(w.other), {}, "d-link")}</p>` : `<div>${field("k-name", w.customer, input("k-name", 'maxlength="40" autocapitalize="words"'))}<div id="k-known"></div></div>`}
<div>${field("k-car", w.car, input("k-car", `maxlength="40" value="${esc(cars[0] || "")}" aria-describedby="k-car-h"`), w.carHint)}${cars.length > 1 ? `<div class="chips k-cars">${cars.map((c) => button("k-car", esc(c), { car: c }, "chip")).join("")}</div>` : ""}</div>
${chips("kind", w.kind, JOBS.map((x) => [x, kinds[x]]), form.kind, "k-kind")}
<div class="d-two">${field("k-date", w.date, input("k-date", `type="date" min="${plusDays(today(), -3650)}" max="${today()}" value="${today()}"`))}${field("k-km", w.km, input("k-km", 'inputmode="numeric" maxlength="9"'))}</div>
<div class="f"><label for="k-note" id="k-note-l"></label>${input("k-note", 'maxlength="120"')}</div>
<div id="k-next-f">${field("k-next", w.next, `<select id="k-next"><option value="">${esc(w.never)}</option>${months.map((m) => `<option value="${m}">${esc(monthOf(m))}</option>`).join("")}</select>`)}</div>
<p class="missing" id="k-wrong" role="alert"></p><button class="btn">${esc(w.go)}</button></form>`);
  depends();
}

/** The month a job usually comes round again is filled in, until someone chooses another. */
function depends() {
  $("#k-note-l").textContent = form.kind === "other" ? w.what : w.note;
  $("#k-next-f").hidden = form.kind === "other";
  $("#k-next").value = form.next ?? nextFor(form.kind);
}

/** The customer whose name is being typed may have a book already. */
async function known() {
  const text = value("k-name");
  const got = text.length > 1 ? (await page.api.find(text, "card")).slice(0, 4) : [];
  if (form.who || text !== value("k-name")) return;
  form.known = got;
  put("k-known", got.length ? `<span class="small">${esc(w.known)}</span><div class="chips">${got.map((c) => button("k-for", esc([c.name, c.cars[0]?.car].filter(Boolean).join(", ")), { code: c.code }, "chip")).join("")}</div>` : "");
}

const FIELD = { name: "k-name", car: "k-car", note: "k-note", date: "k-date", km: "k-km", next: "k-next" };
async function writeJob() {
  const { who } = form;
  const got = await act("card-job", { code: who?.code, name: who ? who.name : value("k-name"), car: value("k-car"), kind: form.kind, date: value("k-date"), km: value("k-km"), note: value("k-note"), next: value("k-next") }, false);
  if (got.error) {
    const note = $("#k-wrong");
    if (note) note.textContent = wrong(got.error);
    return ($(`#${FIELD[got.error]}`) || $('[data-do="k-kind"]'))?.focus();
  }
  say(words(w.wrote, { name: got.name }));
  Object.assign(form, { who: atHand(), kind: "", next: null, known: [] });
  drawForm();
  // A new book: the customer is still here, so their phone can open it now.
  if (got.fresh && !cfg.demo) return showCode(got.code, got.name);
  $("#k-form-h").focus({ preventScroll: true });
}

// ---------- everything the staff can tap ----------

const tap = {
  "k-give": async (b) => {
    const { code: id, name } = b.dataset;
    if (!(await act("card-given", { code: id })).error) say(words(w.gave, { name }));
    page.done();
  },
  "k-undo": (b) =>
    twice(b, async () => {
      const got = await act("card-undo", { id: Number(b.dataset.id) });
      if (!got.error) say(words(w.undone, { name: b.dataset.name }));
    }),
  "k-came": async (b) => {
    const got = await act("card-came", { code: b.dataset.code });
    if (!got.error) say(words(w.hereDone, { name: got.name }));
  },
  "k-key": (b) => showCode(b.dataset.code, card(b.dataset.code).name),
  "k-copy": (b) => copyLink(b, code.link),
  "k-close"() {
    code = null;
    drawCode();
    search();
    $("#k-who").focus();
  },
  "k-ask"(b) {
    sure = b.dataset.code;
    drawList();
    $('[data-do="k-keep"]')?.focus();
  },
  "k-keep"() {
    sure = "";
    drawList();
  },
  async "k-drop"(b) {
    sure = "";
    const got = await act("card-drop", { code: b.dataset.code });
    if (!got.error) say(words(w.removed, { name: got.name }));
    if (form.who?.code === b.dataset.code) (form.who = null), drawForm();
    await search();
    $("#k-who")?.focus();
  },
  "k-print"() {
    poster();
    print();
  },
  "k-change"() {
    door.ask = true;
    put("k-sign", doorBox());
    $('[data-do="k-stay"]').focus();
  },
  "k-stay"() {
    door.ask = false;
    put("k-sign", doorBox());
  },
  "k-fresh": () => openDoor(true),
  /** A job for someone who has a book: from the list, or from the names under the field. */
  "k-for"(b) {
    Object.assign(form, { who: card(b.dataset.code), known: [] });
    drawForm();
    $("#k-form").scrollIntoView({ block: "nearest" });
    $("#k-form-h").focus({ preventScroll: true });
  },
  "k-other"() {
    form.who = null;
    drawForm();
    $("#k-name").focus();
  },
  "k-car": (b) => ($("#k-car").value = b.dataset.car),
  "k-kind"(b) {
    Object.assign(form, { kind: b.dataset.value, next: null });
    for (const other of $$('[data-do="k-kind"]')) other.setAttribute("aria-pressed", String(other === b));
    $("#k-wrong").textContent = "";
    depends();
  },
};

// ---------- this part, as desk.js uses it ----------

export default (around) => {
  page = around;
  let typing;

  function draw() {
    if (!book) {
      put("k-day", dayBox());
      old = new Set(page.v.cards.day.map((e) => e.id));
    }
    put("k-n", esc(words(w.total, { n: page.v.cards.total })));
    if (shown === page.v.v) return;
    shown = page.v.v;
    if (code && !code.got) look();
    if ($("#k-box").open && !code) search();
  }

  return {
    left: () => (book ? '<section class="d-box d-add" id="k-form"></section>' : '<section class="d-box" id="k-day"></section>'),
    right: () => `<details class="d-box" id="k-box"${book ? " open" : ""}><summary>${esc(w.cards)} <span id="k-n"></span></summary><div id="k-code" hidden></div><div id="k-find">${field("k-who", w.find, input("k-who", 'type="search" maxlength="40"'))}<div id="k-list"></div></div></details>
${book ? "" : `<details class="d-box" id="k-door"><summary>${esc(w.door.h)}</summary><div id="k-sign"></div></details>`}`,
    start() {
      $("#k-box").addEventListener("toggle", () => $("#k-box").open && !code && search());
      $("#k-door")?.addEventListener("toggle", () => $("#k-door").open && !door && openDoor());
      if (book) (form.who = atHand()), drawForm();
      draw();
    },
    news: book ? undefined : news,
    draw,
    tap,
    send: { "k-job": writeJob },
    /** How long until the next look. Someone is scanning the code now, or could be showing their reward at the desk: look more often. */
    pause: () => (code && !code.got ? 3000 : book ? 60_000 : 12_000),
    change(e) {
      if (e.target.id === "k-next") form.next = e.target.value;
      if (e.target.id === "k-date" && form.next === null) depends();
    },
    typed(e) {
      if (e.target.closest("#k-job")) $("#k-wrong").textContent = "";
      const run = { "k-who": search, "k-name": known }[e.target.id];
      if (!run) return;
      clearTimeout(typing);
      typing = setTimeout(run, 250);
    },
  };
};
