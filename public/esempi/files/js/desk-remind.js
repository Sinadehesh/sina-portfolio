// The reminders' part of the staff's page (desk.js): who is coming, who
// answered, which places are still free, and the list of customers who said yes.

import { dayName, timeName, fill } from "./message.js";
import { plusDays } from "./when.js";
import { cost, readTime, ASK_AT_MOST } from "./remind.js";
import { LANG_NAME } from "./desk-text.js";
import { $, $$, esc, cfg, trade, t, ICON, today, nowAt, near, moment, brief, money, number, by, put, head, button, small, callLink, field, input, chips, dayInput, timeInput, value, rows, none, some, say, qrPicture, copyLink, twice } from "./desk-kit.js";

let page; // the page around this part: what the server said last (page.v), and how to ask for something

// ---------- what this part remembers ----------

let old = new Map(); // the answer each reminder had before that, to show what has just changed
let chosen = null; // the person a new date is for: { id, name }
let code = null; // the QR code on the screen: { id, name, link, words, qr, got }
let found = null; // the people the search found
let sure = 0; // the person we are asking "take them off the list?" about
const form = { how: "code", lang: cfg.demo ? cfg.lang : cfg.languages[0], kind: "check", day: "" };
const offer = { key: "", n: 1, ask: 0 };

const who = (id) => page.v.people.find((p) => p.id === id);
const kindOf = (i) => (t.kinds?.[i.kind] || "");
/** Which car, or which class: a class in the words of this page, not in the customer's language. */
function whatOf(i) {
  const name = i.ref && page.v.lessons?.find((l) => l.ref === i.ref)?.name;
  return name ? name[cfg.lang] || name.it : i.what;
}
const whenOf = (i) => (i.kind === "visit" ? `${i.date}T${i.time}` : i.kind === "before" ? i.date : i.kind === "after" ? i.until_date : i.slot || i.date);

/** Does it, then the page shows how things are now. The first messages leave a moment later: look again. */
async function act(what, data, tell = true) {
  const got = await page.act(what, data, tell);
  if (!got.error && ["add", "plan", "paste", "offer"].includes(what)) setTimeout(page.load, 2500);
  return got;
}

// ---------- what the staff have to do ----------

function news() {
  const cards = [];
  for (const i of page.v.items) {
    const p = i.news && who(i.person);
    const line = p && t.line[i.news];
    if (line) cards.push({ kind: i.news, call: p, text: fill(line, { name: p.name, when: moment(whenOf(i)), was: moment(i.was), kind: kindOf(i).toLowerCase(), what: whatOf(i) }), done: button("seen", ICON.tick + esc(t.done), { id: i.id }) });
  }
  for (const p of page.v.people) if (p.wrote) cards.push({ kind: "wrote", call: p, text: fill(t.wrote, { name: p.name }), done: button("called", ICON.tick + esc(t.done), { id: p.id }) });
  return cards;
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
const dayTitle = (date) => `${near(date) ? `${near(date)}, ` : ""}${dayName(date, t.locale)}`;

const BOARD = {
  /** Visits day by day, with the free slots between them. The next day is open and has the three numbers. */
  dentist() {
    const visits = page.v.items.filter((i) => i.kind === "visit" && ["wait", "sent", "yes", "late", "failed"].includes(i.state) && whenOf(i) > nowAt());
    const free = page.v.places.filter((p) => !p.ref);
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
    const of = (state) => page.v.items.filter((i) => t.kinds[i.kind] && i.state === state);
    const coming = of("yes").filter((i) => i.slot > nowAt()).sort(by((i) => i.slot)).map((i) => row(i, brief(i.slot), about(i)));
    const quiet = of("sent").sort(by((i) => i.sent_at)).map((i) => row(i, brief(i.sent_at.slice(0, 10)), about(i)));
    const next = of("wait").sort(by((i) => i.send_at)).map((i) => row(i, brief(i.send_at.slice(0, 10)), about(i), true));
    return [head(t.yesH, "", 3), coming.length ? rows(coming) : none(t.yesNone), quiet.length ? head(t.open, "", 3) + some(quiet) : "", next.length ? head(t.next, "", 3) + some(next, 5) : ""].join("");
  },
  hotel() {
    const guests = (kind, day, fits) => page.v.items.filter((i) => i.kind === kind && fits(i)).sort(by((i) => i[day])).map((i) => row(i, brief(i[day]), LANG_NAME[who(i.person)?.lang]));
    const arrive = guests("before", "date", (i) => i.date >= today());
    const leave = guests("after", "until_date", (i) => i.date <= today() && i.until_date >= plusDays(today(), -3));
    return arrive.length + leave.length ? [head(t.arrive, "", 3), arrive.length ? some(arrive) : none(t.empty), leave.length ? head(t.left, "", 3) + some(leave) : ""].join("") : none(t.empty);
  },
  gym() {
    const coming = page.v.items.filter((i) => i.state === "yes" && i.slot > nowAt()).sort(by((i) => i.slot)).map((i) => row(i, brief(i.slot), whatOf(i)));
    const miss = page.v.items.filter((i) => i.kind === "miss" && (i.state === "wait" || i.state === "sent")).sort(by((i) => i.sent_at || i.send_at)).map((i) => row(i, brief((i.sent_at || i.send_at).slice(0, 10)), fill(t.away, { day: dayName(i.date, t.locale, "date") }), true));
    return [head(t.yesH, "", 3), coming.length ? rows(coming) : none(t.yesNone), head(t.missH, "", 3), miss.length ? some(miss, 5) : none(t.missNone)].join("");
  },
};

/** Gyms: a class with places left, offered to people who said yes. */
function offerBox() {
  const list = (page.v.lessons || []).filter((l) => !l.off && l.slot > nowAt());
  if (!list.length || !page.v.totals.free) return `${head(t.offer.h)}${none(list.length ? t.offer.none : t.offer.empty)}`;
  const most = Math.min(page.v.totals.free, ASK_AT_MOST);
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
  const list = page.v.places.filter((p) => !p.ref);
  return list.length
    ? `<ul class="d-slots">${list.map((p) => `<li${old.size && !old.has(p.slot) ? ' class="hit"' : ""}><span>${esc(brief(p.slot))}${p.n > 1 ? ` (${p.n})` : ""}</span>${small("unfree", ICON.close, fill(t.free.remove, { when: moment(p.slot) }), { slot: p.slot })}</li>`).join("")}</ul>`
    : none(t.free.none);
}

function moneyLine() {
  if (cfg.demo) return esc(fill(t.demo.cost, { x: money(cost(page.v.sent)) }));
  const month = new Intl.DateTimeFormat(t.locale, { month: "long", timeZone: "UTC" }).format(new Date(`${today()}T12:00:00Z`));
  const n = (page.v.sent.utility || 0) + (page.v.sent.marketing || 0);
  return esc(n ? fill(t.cost, { month, n, x: money(cost(page.v.sent)) }) : fill(t.costNone, { month }));
}

function draw() {
  put("board", BOARD[trade]());
  if (trade === "gym") put("offer", offerBox());
  if ($("#places")) put("places", placesBox());
  put("cost", moneyLine());
  put("n-people", esc(fill(t.people.n, { n: page.v.totals.people })));
  old = new Map([...page.v.items.map((i) => [i.id, `${i.state}${i.slot}${i.date}${i.time}`]), ...page.v.places.map((p) => [p.slot, 1])]);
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
    const names = new Map((page.v.lessons || []).map((l) => [l.ref, l.name[cfg.lang] || l.name.it]));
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
  return `<div class="d-code">${head(fill(t.qr.h, { name: code.name }), "add-h")}<p>${esc(t.qr.p)}</p>
${qrPicture(code.qr)}
<p class="d-words" dir="auto">${esc(code.words)}</p><p class="d-wait">${esc(t.qr.wait)}</p>
<div class="acts">${cfg.demo ? button("scan", esc(fill(t.demo.scan, { name: code.name.split(" ")[0] }))) : button("copy", esc(t.qr.copy), {}, "btn small line")}${button("close", esc(t.qr.close), {}, "btn small line")}</div></div>`;
}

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
  const got = await page.api.act("qr", { person: id });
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
  const list = await page.api.find(text);
  if (text !== value("who")) return; // they typed on while we were looking
  found = list;
  put("found", peopleList());
}

// ---------- everything the staff can tap ----------

const person = (id) => found?.find((p) => p.id === id) || who(id);
const tap = {
  seen: (b) => page.done(act("seen", { item: Number(b.dataset.id) })),
  called: (b) => page.done(act("called", { person: Number(b.dataset.id) })),
  cancel: (b) => twice(b, () => act("cancel", { item: Number(b.dataset.id) })),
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
  copy: (b) => copyLink(b, code.link),
  close() {
    code = null;
    drawAdd();
    if ($("#who-box").open) search();
  },
  scan: () => page.api.act("scan", { person: code.id }),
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
};

const send = {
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
};

// ---------- this part, as desk.js uses it ----------

const places = () =>
  ["dentist", "garage"].includes(trade)
    ? `<section class="d-box">${head(t.free.h)}<p class="hint">${esc(t.freeHint)}</p><div id="places"></div><details class="d-more"><summary><b>${esc(t.free.add)}</b></summary><form id="free-form" class="d-form" novalidate><div class="d-two">${field("f-day", t.free.day, dayInput("f-day"))}${field("f-time", t.free.time, timeInput("f-time"), t.free.hour)}</div><p class="missing" id="f-wrong" role="alert"></p><button class="btn small line">${esc(t.add.go)}</button></form></details></section>`
    : "";
const lists = () =>
  t.paste.h
    ? `<details class="d-box"><summary>${esc(t.paste.h)}</summary><form id="paste-form" class="d-form"><div class="f"><label for="p-text">${esc(t.paste.p)}</label><textarea id="p-text" rows="5" spellcheck="false"></textarea></div><p id="p-said" class="done" role="status"></p><button class="btn small line">${esc(t.paste.go)}</button></form></details>`
    : "";

export default (around) => {
  page = around;
  let typing;
  return {
    lines: [cfg.off ? t.off : cfg.trial && !cfg.demo ? t.trial : ""],
    left: () => `<section class="d-box" id="board"></section>${trade === "gym" ? '<section class="d-box" id="offer"></section>' : places()}`,
    right: () => `<section class="d-box d-add" id="add"></section>${lists()}
<details class="d-box" id="who-box"><summary>${esc(t.people.h)} <span id="n-people"></span></summary>${field("who", t.people.find, input("who", 'type="search" maxlength="40"'))}<div id="found"></div></details>
<p class="d-cost" id="cost"></p>`,
    start() {
      old = new Map();
      code = null;
      $("#who-box").addEventListener("toggle", () => $("#who-box").open && search());
      draw();
      drawAdd();
    },
    news,
    draw,
    tap,
    send,
    /** Someone is scanning the code right now: look more often. */
    pause: () => (code && !code.got ? 3000 : 60_000),
    change(e) {
      if (e.target.id === "o-lesson") offer.key = e.target.value;
    },
    typed(e) {
      if (e.target.id === "a-name" || e.target.closest("#add-form")) $("#a-wrong").textContent = "";
      if (e.target.id !== "who") return;
      clearTimeout(typing);
      typing = setTimeout(search, 250);
    },
  };
};
