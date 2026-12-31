// The staff's page: who is coming, who answered, which places are still free,
// and the list of customers who said yes. On a real site everything comes from
// the server (remind/src/index.js), which only answers a phone or computer
// that was let in. On the example pages desk-try.js stands in for the server
// and nothing leaves the browser.

import { plusDays } from "./when.js";
import { dayName, timeName, timeInWords, fill } from "./message.js";
import { cost, readTime, ASK_AT_MOST } from "./remind.js";
import { deskWords, LANG_NAME } from "./desk-text.js";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const cfg = JSON.parse($("#cfg").textContent);
const { trade } = cfg;
const t = deskWords(cfg.lang, trade);
const root = $("#desk");

const svg = (d) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ICON = {
  phone: svg("M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z"),
  tick: svg("M4 12.5l5 5L20 6.5"), close: svg("M6 6l12 12M18 6L6 18"), plus: svg("M12 5v14M5 12h14"), less: svg("M5 12h14"),
  moved: svg("M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"), free: svg("M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"), chat: svg("M4 20l1.4-4.2A8 8 0 1 1 9 19z"), alert: svg("M12 4v10M12 19v.5"),
};
const NEWS_ICON = { yes: ICON.tick, back: ICON.tick, moved: ICON.moved, free: ICON.free, call: ICON.phone, failed: ICON.alert, wrote: ICON.chat };

// ---------- the server ----------

function server() {
  let seen = "";
  const talk = async (query, body) => {
    try {
      const res = await fetch(`/api/clienti${query}`, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : { cache: "no-store" });
      if (res.status === 204) return { same: true };
      const got = await res.json();
      return res.ok || got.error ? got : { error: "what" };
    } catch {
      return { error: "net" };
    }
  };
  return {
    async view() {
      const got = await talk(seen && v ? `?v=${encodeURIComponent(seen)}` : "");
      if (got.v) seen = got.v;
      return got;
    },
    find: async (text) => (await talk(`?who=${encodeURIComponent(text)}`)).found || [],
    act: (what, data) => talk("", { ...data, do: what }),
  };
}

// ---------- what the page remembers ----------

let v = null; // what the server said last
let old = new Map(); // the answer each reminder had before that, to show what has just changed
let chosen = null; // the person a new date is for: { id, name }
let code = null; // the QR code on the screen: { id, name, link, words, qr, got }
let found = null; // the people the search found
let sure = 0; // the person we are asking "take them off the list?" about
const form = { how: "code", lang: cfg.demo ? cfg.lang : cfg.languages[0], kind: "check", day: "" };
const offer = { key: "", n: 1, ask: 0 };
const api = cfg.demo ? await (await import("./desk-try.js")).tryOut(cfg, t, { changed: () => load(), say: (text) => say(text) }) : server();

// ---------- days and people in words ----------

const today = () => v.now.date;
const nowAt = () => `${v.now.date}T${String(Math.floor(v.now.minutes / 60)).padStart(2, "0")}:${String(v.now.minutes % 60).padStart(2, "0")}`;
const near = (date) => (date === today() ? t.today : date === plusDays(today(), 1) ? t.tomorrow : "");
/** "domani", "giovedì 14 gennaio"; inside an English sentence "on Thursday 14 January". */
const dayIn = (date) => near(date) || `${cfg.lang === "en" ? "on " : ""}${dayName(date, t.locale)}`;
/** A day, or a day and a time: "2027-01-14T10:00" -> "domani alle 10:00". */
const moment = (slot) => (!slot ? "" : slot.length > 10 ? fill(t.at, { day: dayIn(slot.slice(0, 10)), time: timeInWords(slot.slice(11, 16), cfg.lang) }) : dayIn(slot));
/** Short, for lists: "domani, 10:00", "gio 14, 10:00"; weeks away "6 nov", a year away "6 nov 2028". */
function brief(slot) {
  const date = slot.slice(0, 10);
  const away = (n) => date > plusDays(today(), n) || date < plusDays(today(), -n);
  const month = (year) => new Intl.DateTimeFormat(t.locale, { day: "numeric", month: "short", ...year, timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
  const day = near(date) || (away(300) ? month({ year: "numeric" }) : away(20) ? month() : dayName(date, t.locale, "short"));
  return slot.length > 10 ? `${day}, ${timeName(slot.slice(11, 16), cfg.lang)}` : day;
}
const who = (id) => v.people.find((p) => p.id === id);
const money = (x) => new Intl.NumberFormat(t.locale, { style: "currency", currency: "EUR" }).format(x);
const number = (phone) => (/^39\d{10}$/.test(phone) ? `+39 ${phone.slice(2, 5)} ${phone.slice(5, 8)} ${phone.slice(8)}` : `+${phone}`);
const kindOf = (i) => (t.kinds?.[i.kind] || "");
/** Which car, or which class: a class in the words of this page, not in the customer's language. */
function whatOf(i) {
  const name = i.ref && v.lessons?.find((l) => l.ref === i.ref)?.name;
  return name ? name[cfg.lang] || name.it : i.what;
}
const whenOf = (i) => (i.kind === "visit" ? `${i.date}T${i.time}` : i.kind === "before" ? i.date : i.kind === "after" ? i.until_date : i.slot || i.date);

// ---------- small pieces ----------

/** Puts new contents in place, only when something changed, and leaves the keyboard where it was. */
function put(id, html) {
  const el = $(`#${id}`);
  if (!el || el.shown === html) return;
  const at = el.contains(document.activeElement) && document.activeElement.dataset.k;
  el.innerHTML = el.shown = html;
  if (at) $(`[data-k="${CSS.escape(at)}"]`, el)?.focus();
}
/** A title. On the example pages the staff's page is a part of a bigger one, so each title is one level lower. */
const head = (text, id = "", n = 2) => `<h${n + (cfg.demo ? 1 : 0)} class="${["", "d-title", "d-h", "d-h3"][n]}"${id ? ` id="${id}" tabindex="-1"` : ""}>${esc(text)}</h${n + (cfg.demo ? 1 : 0)}>`;
const button = (what, text, data = {}, cls = "btn small", more = "") => `<button type="button" class="${cls}"${more} data-do="${what}" data-k="${what}-${Object.values(data).join("-")}"${Object.entries(data).map(([k, x]) => ` data-${k}="${esc(x)}"`).join("")}>${text}</button>`;
/** A button with only a picture: its name is read out and shown when the mouse rests on it. */
const small = (what, icon, name, data) => button(what, icon, data, "d-ic", ` title="${esc(name)}" aria-label="${esc(name)}"`);
const callLink = (p, full = true) => (p?.phone ? `<a class="${full ? "btn small line" : "d-ic"}" href="tel:+${esc(p.phone)}" title="${esc(`${t.call} ${p.name}`)}"${full ? "" : ` aria-label="${esc(`${t.call} ${p.name}`)}"`}>${ICON.phone}${full ? esc(t.call) : ""}</a>` : "");
const field = (id, label, input, hint = "") => `<div class="f"><label for="${id}">${esc(label)}</label>${input}${hint ? `<p class="hint" id="${id}-h">${esc(hint)}</p>` : ""}</div>`;
const input = (id, attrs = "") => `<input id="${id}" name="${id}" autocomplete="off" ${attrs}>`;
const chips = (name, label, options, now) => `<div class="f" role="group" aria-label="${esc(label)}"><span class="lab">${esc(label)}</span><div class="chips">${options.map(([x, text]) => `<button type="button" class="chip" data-do="set" data-k="${name}-${esc(x)}" data-name="${name}" data-value="${esc(x)}" aria-pressed="${String(x) === String(now)}">${esc(text)}</button>`).join("")}</div></div>`;
const dayInput = (id, value = "") => input(id, `type="date" min="${today()}" max="${plusDays(today(), 800)}" value="${value}"`);
const timeInput = (id) => input(id, `maxlength="8" aria-describedby="${id}-h"`);

let timer;
function say(text) {
  const note = $("#said");
  note.textContent = text;
  note.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => (note.hidden = true), 5000);
}

// ---------- what the staff have to do ----------

function news() {
  const cards = [];
  for (const i of v.items) {
    const p = i.news && who(i.person);
    const line = p && t.line[i.news];
    if (line) cards.push({ kind: i.news, p, text: fill(line, { name: p.name, when: moment(whenOf(i)), was: moment(i.was), kind: kindOf(i).toLowerCase(), what: whatOf(i) }), done: button("seen", ICON.tick + esc(t.done), { id: i.id }) });
  }
  for (const p of v.people) if (p.wrote) cards.push({ kind: "wrote", p, text: fill(t.wrote, { name: p.name }), done: button("called", ICON.tick + esc(t.done), { id: p.id }) });
  const urgent = ["call", "wrote", "failed"];
  cards.sort((a, b) => urgent.includes(b.kind) - urgent.includes(a.kind));
  return cards.length
    ? `<ul class="d-news">${cards.map((c) => `<li class="n-${c.kind}"><span class="d-sign">${NEWS_ICON[c.kind]}</span><p>${esc(c.text)}</p><div class="acts">${urgent.includes(c.kind) ? callLink(c.p) : ""}${c.done}</div></li>`).join("")}</ul>`
    : `<p class="d-calm">${ICON.tick}${esc(t.newsNone)}</p>`;
}

// ---------- the board ----------

function tagOf(i, p) {
  if (!p.yes_at) return t.tag.ask;
  if (i.kind === "before" || i.kind === "after") if (i.state === "sent") return t.tag.seen;
  if (i.state !== "wait") return t.tag[i.state];
  return fill(t.tag.wait, { when: i.send_at <= nowAt() ? t.soon : brief(i.send_at) });
}

/** One line of the board. dated: the first column is already the day of the message, so the label doesn't repeat it. */
function row(i, time, sub = "", dated = false) {
  const p = who(i.person);
  if (!p) return "";
  const tag = dated && p.yes_at && i.state === "wait" ? "" : `<em class="d-tag">${esc(tagOf(i, p))}</em>`;
  const state = p.yes_at ? i.state : "ask";
  const hit = old.size && old.get(i.id) !== `${i.state}${i.slot}${i.date}${i.time}`;
  const name = fill(t.drop, { name: p.name, when: moment(whenOf(i)) });
  return `<li class="d-row s-${state}${tag ? "" : " lean"}${hit ? " hit" : ""}"><span class="d-time">${esc(time)}</span><span class="d-who"><b>${esc(p.name)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}</span>${tag}<span class="d-tools">${state === "sent" && i.kind !== "after" ? callLink(p, false) : ""}${small("cancel", ICON.close, name, { id: i.id })}</span></li>`;
}
const rows = (list) => `<ul class="d-rows">${list.join("")}</ul>`;
const none = (text) => `<p class="d-none">${esc(text)}</p>`;
/** The first ones of a long list; the rest after a tap. */
const some = (list, max = 8) => (list.length > max + 2 ? `${rows(list.slice(0, max))}<details class="d-more"><summary>${esc(fill(t.more, { n: list.length - max }))}</summary>${rows(list.slice(max))}</details>` : rows(list));
const dayTitle = (date) => `${near(date) ? `${near(date)}, ` : ""}${dayName(date, t.locale)}`;
const by = (f) => (a, b) => String(f(a)).localeCompare(String(f(b)));

const BOARD = {
  /** Visits day by day, with the free slots between them. The next day is open and has the three numbers. */
  dentist() {
    const visits = v.items.filter((i) => i.kind === "visit" && ["wait", "sent", "yes", "late", "failed"].includes(i.state) && whenOf(i) > nowAt());
    const free = v.places.filter((p) => !p.ref);
    const days = [...new Set(visits.map((i) => i.date))].sort();
    if (!days.length) return none(t.empty);
    return days.map((date, n) => {
      const mine = visits.filter((i) => i.date === date);
      const open = free.filter((p) => p.slot.slice(0, 10) === date);
      const list = [
        ...mine.map((i) => [i.time, row(i, timeName(i.time, cfg.lang))]),
        ...open.map((p) => [p.slot.slice(11, 16), `<li class="d-row s-open"><span class="d-time">${esc(timeName(p.slot.slice(11, 16), cfg.lang))}</span><span class="d-who"><b>${esc(t.freeRow)}</b></span></li>`]),
      ].sort(by((x) => x[0])).map((x) => x[1]);
      const count = (state) => mine.filter((i) => i.state === state).length;
      const sums = [["yes", count("yes")], ["sent", count("sent")], ["free", open.length]];
      const sum = `<ul class="d-sum">${sums.map(([k, x]) => `<li class="s-${k === "free" ? "open" : k}"><b>${x}</b> ${esc(t.sum[k][x === 1 ? 0 : 1])}</li>`).join("")}</ul>`;
      return n === 0 ? `${head(dayTitle(date), "", 3)}${sum}${rows(list)}` : `<details class="d-more"><summary><b>${esc(dayTitle(date))}</b> <span>${mine.length}</span></summary>${rows(list)}</details>`;
    }).join("");
  },
  garage() {
    const about = (i) => `${kindOf(i)}, ${i.what}`;
    const of = (state) => v.items.filter((i) => t.kinds[i.kind] && i.state === state);
    const coming = of("yes").filter((i) => i.slot > nowAt()).sort(by((i) => i.slot)).map((i) => row(i, brief(i.slot), about(i)));
    const quiet = of("sent").sort(by((i) => i.sent_at)).map((i) => row(i, brief(i.sent_at.slice(0, 10)), about(i)));
    const next = of("wait").sort(by((i) => i.send_at)).map((i) => row(i, brief(i.send_at.slice(0, 10)), about(i), true));
    return [head(t.yesH, "", 3), coming.length ? rows(coming) : none(t.yesNone), quiet.length ? head(t.open, "", 3) + some(quiet) : "", next.length ? head(t.next, "", 3) + some(next, 5) : ""].join("");
  },
  hotel() {
    const guests = (kind, day, fits) => v.items.filter((i) => i.kind === kind && fits(i)).sort(by((i) => i[day])).map((i) => row(i, brief(i[day]), LANG_NAME[who(i.person)?.lang]));
    const arrive = guests("before", "date", (i) => i.date >= today());
    const leave = guests("after", "until_date", (i) => i.date <= today() && i.until_date >= plusDays(today(), -3));
    return arrive.length + leave.length ? [head(t.arrive, "", 3), arrive.length ? some(arrive) : none(t.empty), leave.length ? head(t.left, "", 3) + some(leave) : ""].join("") : none(t.empty);
  },
  gym() {
    const coming = v.items.filter((i) => i.state === "yes" && i.slot > nowAt()).sort(by((i) => i.slot)).map((i) => row(i, brief(i.slot), whatOf(i)));
    const miss = v.items.filter((i) => i.kind === "miss" && (i.state === "wait" || i.state === "sent")).sort(by((i) => i.sent_at || i.send_at)).map((i) => row(i, brief((i.sent_at || i.send_at).slice(0, 10)), fill(t.away, { day: dayName(i.date, t.locale, "date") }), true));
    return [head(t.yesH, "", 3), coming.length ? rows(coming) : none(t.yesNone), head(t.missH, "", 3), miss.length ? some(miss, 5) : none(t.missNone)].join("");
  },
};

/** Gyms: a class with places left, offered to people who said yes. */
function offerBox() {
  const list = (v.lessons || []).filter((l) => !l.off && l.slot > nowAt());
  if (!list.length || !v.totals.free) return `${head(t.offer.h)}${none(list.length ? t.offer.none : t.offer.empty)}`;
  const most = Math.min(v.totals.free, ASK_AT_MOST);
  const sizes = [10, 20, 40].filter((n) => n < most).concat(most < 40 ? most : []);
  if (!sizes.includes(offer.ask)) offer.ask = sizes[Math.min(1, sizes.length - 1)];
  if (!list.some((l) => `${l.slot}|${l.ref}` === offer.key)) offer.key = `${list[0].slot}|${list[0].ref}`;
  const options = list.map((l) => `<option value="${esc(`${l.slot}|${l.ref}`)}"${`${l.slot}|${l.ref}` === offer.key ? " selected" : ""}>${esc(`${brief(l.slot)} · ${l.name[cfg.lang] || l.name.it}`)}</option>`).join("");
  return `${head(t.offer.h)}<form id="offer-form" class="d-form">
${field("o-lesson", t.offer.lesson, `<select id="o-lesson" data-k="o-lesson">${options}</select>`)}
<div class="f"><span class="lab" id="o-n">${esc(t.offer.n)}</span><div class="d-step" role="group" aria-labelledby="o-n">${small("places", ICON.less, t.offer.less, { by: -1 })}<output aria-live="polite">${offer.n}</output>${small("places", ICON.plus, t.offer.plus, { by: 1 })}</div></div>
${chips("ask", t.offer.ask, sizes.map((n) => [n, n]), offer.ask)}
<p class="hint">${esc(fill(t.offer.cost, { x: money(cost({ marketing: offer.ask })) }))}</p>
<button class="btn" data-k="o-go">${esc(t.offer.go)}</button></form>`;
}

/** Times the business can still give away. */
function placesBox() {
  const list = v.places.filter((p) => !p.ref);
  return list.length
    ? `<ul class="d-slots">${list.map((p) => `<li${old.size && !old.has(p.slot) ? ' class="hit"' : ""}><span>${esc(brief(p.slot))}${p.n > 1 ? ` (${p.n})` : ""}</span>${small("unfree", ICON.close, fill(t.free.remove, { when: moment(p.slot) }), { slot: p.slot })}</li>`).join("")}</ul>`
    : none(t.free.none);
}

function moneyLine() {
  if (cfg.demo) return esc(fill(t.demo.cost, { x: money(cost(v.sent)) }));
  const month = new Intl.DateTimeFormat(t.locale, { month: "long", timeZone: "UTC" }).format(new Date(`${today()}T12:00:00Z`));
  const n = (v.sent.utility || 0) + (v.sent.marketing || 0);
  return esc(n ? fill(t.cost, { month, n, x: money(cost(v.sent)) }) : fill(t.costNone, { month }));
}

function draw() {
  put("news", news());
  put("board", BOARD[trade]());
  if (trade === "gym") put("offer", offerBox());
  if ($("#places")) put("places", placesBox());
  put("cost", moneyLine());
  put("n-people", esc(fill(t.people.n, { n: v.totals.people })));
  old = new Map([...v.items.map((i) => [i.id, `${i.state}${i.slot}${i.date}${i.time}`]), ...v.places.map((p) => [p.slot, 1])]);
  // The person in front of the QR code has sent their message.
  if (code && !code.got) {
    const p = who(code.id);
    if (!p || p.yes_at) {
      code.got = true;
      drawAdd();
    }
  }
}

// ---------- adding someone ----------

const PLAN = {
  dentist: () => `<div class="d-two">${field("a-day", t.day, dayInput("a-day", form.day))}${field("a-time", t.time, timeInput("a-time"), t.free.hour)}</div>`,
  hotel: () => `<div class="d-two">${field("a-day", t.day, dayInput("a-day"))}${field("a-until", t.until, dayInput("a-until"))}</div>`,
  garage() {
    const [y, m] = today().split("-").map(Number);
    const months = Array.from({ length: 12 }, (_, k) => `<option value="${String(k + 1).padStart(2, "0")}"${k + 1 === m ? " selected" : ""}>${esc(new Intl.DateTimeFormat(t.locale, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2024, k, 15))))}</option>`).join("");
    const years = [y, y + 1, y + 2].map((x) => `<option>${x}</option>`).join("");
    return `${chips("kind", t.kind, Object.entries(t.kinds), form.kind)}${field("a-what", t.car, input("a-what", `maxlength="40" aria-describedby="a-what-h"`), t.carHint)}
<div class="d-two" data-only="check"><div class="f"><label for="a-month">${esc(t.due)}</label><select id="a-month">${months}</select></div>${field("a-year", t.add.year, `<select id="a-year">${years}</select>`)}</div>
<div data-only="service">${field("a-day", t.day, dayInput("a-day"))}</div>`;
  },
  gym() {
    const names = new Map((v.lessons || []).map((l) => [l.ref, l.name[cfg.lang] || l.name.it]));
    return field("a-ref", t.likes, `<select id="a-ref"><option value="0">${esc(t.any)}</option>${[...names].sort(by((x) => x[1])).map(([ref, name]) => `<option value="${ref}">${esc(name)}</option>`).join("")}</select>`);
  },
};

function drawAdd() {
  if (code) return put("add", codePanel());
  const hows = ["code", "paper", ...(trade === "dentist" ? [] : ["said"])].map((x) => [x, t.add[x]]);
  const whose = chosen
    ? `<p class="d-for"><b>${esc(fill(t.add.forWho, { name: chosen.name }))}</b>${button("other", esc(t.add.other), {}, "d-link")}</p>`
    : field("a-name", t.add.name, input("a-name", 'maxlength="40" autocapitalize="words"'));
  const yes = chosen
    ? ""
    : `${chips("how", t.add.how, hows, form.how)}<div data-phone>${field("a-phone", t.add.phone, input("a-phone", 'type="tel" inputmode="tel" maxlength="20"'))}</div>${cfg.languages.length > 1 ? chips("lang", t.add.lang, cfg.languages.map((l) => [l, LANG_NAME[l]]), form.lang) : ""}`;
  // A new form every time: what was typed for one person never stays for the next.
  $("#add").shown = "";
  put("add", `${head(t.addH, "add-h")}<form id="add-form" class="d-form" novalidate>${whose}${PLAN[trade]()}${yes}<p class="missing" id="a-wrong" role="alert"></p><button class="btn">${ICON.plus}${esc(t.add.go)}</button></form>`);
  depends();
}

/** Shows only the fields that matter for what was chosen. */
function depends() {
  const phone = $("[data-phone]");
  if (phone) phone.hidden = form.how === "code";
  for (const el of $$("[data-only]")) el.hidden = el.dataset.only !== form.kind;
}

function codePanel() {
  if (code.got) return `<div class="d-code got"><span class="d-sign">${ICON.tick}</span>${head(fill(t.qr.got, { name: code.name }), "add-h")}${button("close", esc(t.qr.close))}</div>`;
  const n = code.qr.size + 8;
  return `<div class="d-code">${head(fill(t.qr.h, { name: code.name }), "add-h")}<p>${esc(t.qr.p)}</p>
<svg class="d-qr" viewBox="-4 -4 ${n} ${n}" role="img" aria-label="QR"><path d="${esc(code.qr.path)}"/></svg>
<p class="d-words" dir="auto">${esc(code.words)}</p><p class="d-wait">${esc(t.qr.wait)}</p>
<div class="acts">${cfg.demo ? button("scan", esc(fill(t.demo.scan, { name: code.name.split(" ")[0] }))) : button("copy", esc(t.qr.copy), {}, "btn small line")}${button("close", esc(t.qr.close), {}, "btn small line")}</div></div>`;
}

const value = (id) => ($(`#${id}`)?.value || "").trim();
const READ = {
  dentist: () => ({ date: value("a-day"), time: readTime(value("a-time")) }),
  hotel: () => ({ date: value("a-day"), until: value("a-until") }),
  garage: () => ({ kind: form.kind, what: value("a-what"), date: { check: `${value("a-year")}-${value("a-month")}`, service: value("a-day") }[form.kind] }),
  gym: () => ({ ref: Number(value("a-ref")) }),
};
/** The field an error is about, to put the keyboard there. */
const WRONG = { name: "a-name", phone: "a-phone", stopped: "a-phone", car: "a-what", date: "a-day", past: "a-time", order: "a-until", twice: "a-day" };

async function add() {
  const plan = READ[trade]();
  const name = chosen?.name || value("a-name");
  const got = await act(chosen ? "plan" : "add", chosen ? { person: chosen.id, plan } : { name, phone: value("a-phone"), how: form.how, lang: form.lang, plan }, false);
  if (got.error) {
    const text = t.errors[got.error] || t.errors.what;
    if (!$("#a-wrong")) return say(text);
    $("#a-wrong").textContent = text;
    const at = got.error === "date" && trade === "dentist" && plan.date ? "a-time" : WRONG[got.error];
    return $(`#${at}`)?.focus();
  }
  form.day = plan.date || "";
  if (got.waiting) return showCode(got.person, name);
  say(fill(chosen ? t.add.planned : t.add.added, { name }));
  chosen = null;
  drawAdd();
  if ($("#who-box").open) search();
}

async function showCode(id, name) {
  const got = await api.act("qr", { person: id });
  if (got.error) return say(t.errors[got.error] || t.errors.what);
  code = { id, name, ...got };
  chosen = null;
  drawAdd();
  $("#add-h").focus();
  $("#add").scrollIntoView({ block: "nearest" });
}

// ---------- the people on the list ----------

function peopleList() {
  if (!found.length) return none(t.people.none);
  return `${value("who") ? "" : `<p class="small">${esc(t.people.last)}</p>`}<ul class="d-people">${found.map((p) => {
    const data = { id: p.id };
    if (p.id === sure) return `<li class="d-sure"><p>${esc(fill(t.people.sure, { name: p.name }))}</p><div class="acts">${button("remove", esc(t.people.yes), data)}${button("keep", esc(t.people.no), data, "btn small line")}</div></li>`;
    const since = p.yes_at ? `${fill(t.people.since, { day: dayName(p.yes_at.slice(0, 10), t.locale, "date") })}, ${t.people.how[p.how]}` : t.tag.ask;
    return `<li><span class="d-who"><b>${esc(p.name)}</b><span>${p.phone ? `${esc(number(p.phone))}<br>` : ""}${esc(since)}</span></span><span class="acts">${p.yes_at ? "" : button("qr", "QR", data, "btn small line")}${trade === "gym" && p.yes_at ? button("came", esc(t.here), data, "btn small line") : ""}${small("for", ICON.plus, fill(t.people.plus, { name: p.name }), data)}${button("ask", esc(t.people.remove), data, "d-link")}</span></li>`;
  }).join("")}</ul>`;
}

async function search() {
  const text = value("who");
  const list = await api.find(text);
  if (text !== value("who")) return; // they typed on while we were looking
  found = list;
  put("found", peopleList());
}

// ---------- everything the staff can tap ----------

/** Does it, then shows how things are now. */
async function act(what, data, tell = true) {
  const got = await api.act(what, data);
  if (got.error === "locked") return lock(), got;
  if (got.error && tell) say(t.errors[got.error] || t.errors.what);
  if (!got.error) {
    await load();
    if (["add", "plan", "paste", "offer"].includes(what)) setTimeout(load, 2500); // the first messages leave a moment later
  }
  return got;
}
const person = (id) => found?.find((p) => p.id === id) || who(id);
/** After a card disappears the keyboard goes to the title above it. */
const andBack = async (work, id) => ((await work), $(`#${id}`)?.focus());

const TAP = {
  seen: (b) => andBack(act("seen", { item: Number(b.dataset.id) }), "news-h"),
  called: (b) => andBack(act("called", { person: Number(b.dataset.id) }), "news-h"),
  /** The first tap asks, the second one does it. */
  cancel(b) {
    if (b.classList.contains("sure")) return act("cancel", { item: Number(b.dataset.id) });
    b.classList.add("sure");
    b.textContent = t.dropSure;
    setTimeout(() => {
      b.classList.remove("sure");
      b.innerHTML = ICON.close;
    }, 4000);
  },
  unfree: (b) => act("unfree", { slot: b.dataset.slot }),
  set(b) {
    const { name, value: x } = b.dataset;
    if (name === "ask") {
      offer.ask = Number(x);
      return put("offer", offerBox());
    }
    form[name] = x;
    for (const other of $$(`[data-name="${name}"]`)) other.setAttribute("aria-pressed", String(other === b));
    depends();
  },
  places(b) {
    offer.n = Math.min(50, Math.max(1, offer.n + Number(b.dataset.by)));
    put("offer", offerBox());
  },
  for(b) {
    chosen = person(Number(b.dataset.id));
    code = null;
    drawAdd();
    $("#add").scrollIntoView({ block: "start" });
    $("#add-h").focus({ preventScroll: true });
  },
  other() {
    chosen = null;
    drawAdd();
    $("#a-name").focus();
  },
  qr: (b) => showCode(Number(b.dataset.id), person(Number(b.dataset.id)).name),
  async copy(b) {
    try {
      await navigator.clipboard.writeText(code.link);
      b.textContent = t.qr.copied;
    } catch {
      // Copying is not allowed here: show the link, already selected.
      const link = Object.assign(document.createElement("input"), { value: code.link, readOnly: true, className: "d-copy" });
      b.replaceWith(link);
      link.select();
    }
  },
  close() {
    code = null;
    drawAdd();
    if ($("#who-box").open) search();
  },
  scan: () => api.act("scan", { person: code.id }),
  async came(b) {
    const p = person(Number(b.dataset.id));
    if (!(await act("came", { person: p.id })).error) say(fill(t.hereDone, { name: p.name }));
  },
  ask(b) {
    sure = Number(b.dataset.id);
    put("found", peopleList());
    $('[data-do="keep"]')?.focus();
  },
  keep() {
    sure = 0;
    put("found", peopleList());
  },
  async remove(b) {
    const p = person(Number(b.dataset.id));
    sure = 0;
    if (!(await act("remove", { person: p.id })).error) say(fill(t.people.removed, { name: p.name }));
    await search();
    $("#who").focus();
  },
  async leave() {
    await api.act("leave", {});
    lock();
  },
  again: () => location.reload(),
};

const SEND = {
  "add-form": add,
  async "free-form"() {
    const got = await act("free", { date: value("f-day"), time: readTime(value("f-time")) }, false);
    $("#f-wrong").textContent = got.error ? t.errors[got.error] || t.errors.what : "";
    if (!got.error) $("#f-time").value = "";
    $("#f-time").focus();
  },
  async "offer-form"() {
    const [slot, ref] = offer.key.split("|");
    const got = await act("offer", { slot, ref: Number(ref), n: offer.n, ask: offer.ask });
    if (!got.error) say(fill(t.offer.sent, { n: got.sending }));
  },
  async "paste-form"() {
    const got = await act("paste", { text: value("p-text") });
    if (got.error) return;
    const names = got.unknown.slice(0, 8).join(", ") + (got.missing > 8 ? ` ${fill(t.paste.more, { n: got.missing - 8 })}` : "");
    $("#p-said").textContent = [fill(t.paste.found, { n: got.found }), names && fill(t.paste.unknown, { names })].filter(Boolean).join(" ");
    $("#p-text").value = "";
  },
  async "open-form"() {
    const got = await api.act("open", { code: value("code") });
    if (got.error) return lock(t.errors[got.error] || t.errors.what);
    start();
  },
};

root.addEventListener("click", (e) => {
  const b = e.target.closest("[data-do]");
  if (b) TAP[b.dataset.do]?.(b);
});
root.addEventListener("submit", async (e) => {
  e.preventDefault();
  // One tap, one request: the button rests until the answer is there.
  const b = $("button:not([type])", e.target);
  if (b.disabled) return;
  b.disabled = true;
  try {
    await SEND[e.target.id]?.();
  } finally {
    b.disabled = false;
  }
});
root.addEventListener("change", (e) => {
  if (e.target.id === "o-lesson") offer.key = e.target.value;
});
let typing;
root.addEventListener("input", (e) => {
  if (e.target.id === "a-name" || e.target.closest("#add-form")) $("#a-wrong").textContent = "";
  if (e.target.id !== "who") return;
  clearTimeout(typing);
  typing = setTimeout(search, 250);
});

// ---------- the frame, the locked door, and keeping up to date ----------

const face = () => `<img src="${esc(cfg.files || "")}/icon-${trade}.svg" alt="" width="40" height="40">`;
const box = (id, html, cls = "") => `<section class="d-box ${cls}">${html}<div id="${id}"></div></section>`;

function frame() {
  const lines = [cfg.off ? t.off : cfg.trial && !cfg.demo ? t.trial : ""].filter(Boolean);
  const free = ["dentist", "garage"].includes(trade)
    ? `<section class="d-box">${head(t.free.h)}<p class="hint">${esc(t.freeHint)}</p><div id="places"></div><details class="d-more"><summary><b>${esc(t.free.add)}</b></summary><form id="free-form" class="d-form" novalidate><div class="d-two">${field("f-day", t.free.day, dayInput("f-day"))}${field("f-time", t.free.time, timeInput("f-time"), t.free.hour)}</div><p class="missing" id="f-wrong" role="alert"></p><button class="btn small line">${esc(t.add.go)}</button></form></details></section>`
    : "";
  const lists = t.paste.h
    ? `<details class="d-box"><summary>${esc(t.paste.h)}</summary><form id="paste-form" class="d-form"><div class="f"><label for="p-text">${esc(t.paste.p)}</label><textarea id="p-text" rows="5" spellcheck="false"></textarea></div><p id="p-said" class="done" role="status"></p><button class="btn small line">${esc(t.paste.go)}</button></form></details>`
    : "";
  root.className = "desk";
  root.innerHTML = `<header class="d-top">${face()}<div><span>${esc(cfg.name)}</span>${head(t.title, "", 1)}</div>${cfg.demo ? "" : `<a class="d-link" href="?l=${cfg.lang === "it" ? "en" : "it"}">${esc(t.other)}</a>${button("leave", esc(t.leave), {}, "d-link")}`}</header>
${lines.map((x) => `<p class="d-line">${esc(x)}</p>`).join("")}<p class="d-line" id="lost" role="status" hidden>${esc(t.errors.net)}</p>
<div class="d-in"><div class="d-col">${box("news", head(t.news, "news-h"), "d-first")}<section class="d-box" id="board"></section>${trade === "gym" ? '<section class="d-box" id="offer"></section>' : free}</div>
<div class="d-col"><section class="d-box d-add" id="add"></section>${lists}
<details class="d-box" id="who-box"><summary>${esc(t.people.h)} <span id="n-people"></span></summary>${field("who", t.people.find, input("who", 'type="search" maxlength="40"'))}<div id="found"></div></details>
<p class="d-cost" id="cost"></p></div></div>
<p class="toast" id="said" role="status" hidden></p>`;
  $("#who-box").addEventListener("toggle", () => $("#who-box").open && search());
}

function lock(wrong = "") {
  v = null;
  code = null;
  root.className = "desk d-lock";
  root.innerHTML = `${face()}<h1 class="d-title">${esc(t.locked.h)}</h1><p>${esc(t.locked.p)}</p><form id="open-form" class="d-form" novalidate>${field("code", t.locked.code, input("code", 'maxlength="12" autocapitalize="characters" spellcheck="false"'))}<p class="missing" role="alert">${esc(wrong)}</p><button class="btn">${esc(t.locked.go)}</button></form>`;
  if (wrong) $("#code").focus();
}

/** Asks how things are now. An open page does this every minute, faster while someone is scanning the code. */
let lost = 0;
async function load() {
  if (!v) return;
  const got = await api.view();
  if (!v) return;
  if (got.error === "locked") return lock();
  lost = got.error ? lost + 1 : 0;
  $("#lost").hidden = lost < 2;
  if (got.error) return;
  if (!got.same) v = got;
  draw();
}

async function start() {
  // The code in the link opens the page once; it doesn't stay in the address.
  const key = location.hash.slice(1);
  if (key && !cfg.demo) history.replaceState(null, "", location.pathname + location.search);
  let got = await api.view();
  if (got.error === "locked" && key) got = (await api.act("open", { code: key })).ok ? await api.view() : { error: "code" };
  if (got.error === "locked" || got.error === "code") return lock(got.error === "code" ? t.errors.code : "");
  if (got.error) {
    root.innerHTML = `<div class="desk-wait"><p>${esc(t.errors.net)}</p>${button("again", esc(t.retry))}</div>`;
    return;
  }
  v = got;
  old = new Map();
  frame();
  draw();
  drawAdd();
}

await start();
if (!cfg.demo) {
  let last = Date.now();
  setInterval(() => {
    const pause = code && !code.got ? 3000 : 60000;
    if (document.visibilityState !== "visible" || Date.now() - last < pause - 500) return;
    last = Date.now();
    load();
  }, 1000);
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && load());
}
