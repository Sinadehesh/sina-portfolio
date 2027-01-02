// The small program behind a trade site: open or closed now, the map, the
// request forms and the moving picture beside them, and the gym's timetable.
// It never sends or saves what a visitor writes: the forms only open the
// visitor's own WhatsApp or email. Where the monthly count is switched on it
// tells the site which button was tapped, and nothing about who tapped it.

import { romeNow, openState, askDays, askTimes, firstFree, isFull, takenNight, nights, plusDays, weekday, weekOf, toMinutes } from "./when.js";
import { compose, whatsapp, email, tapOf, dayName, timeName, fill } from "./message.js";
import { lessonsHtml, dayLabel, nextHtml, openingDay } from "./board.js";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const make = (tag, props = {}, ...kids) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...kids);
  return el;
};
const cfg = JSON.parse($("#cfg").textContent);
const { w } = cfg;

// ---------- Open or closed now ----------
function status() {
  const s = openState(cfg.hours, cfg.special, romeNow());
  const text = s.closes ? w.status.open : s.inDays === 0 ? w.status.closed : s.inDays === 1 ? w.status.closedTomorrow : w.status.closedLater;
  for (const el of $$("[data-status]")) {
    el.textContent = fill(text, { t: timeName(s.closes || s.opens || "00:00", cfg.lang) });
    el.classList.toggle("open", Boolean(s.closes));
    el.hidden = false;
  }
  const today = String(weekday(romeNow().date));
  for (const row of $$("[data-days]:is(tr)")) row.classList.toggle("today", row.dataset.days.includes(today));
}
status();
setInterval(status, 60000);
// What had a last day goes away after it, also on a page left open or saved.
for (const el of $$("[data-until]")) if (el.dataset.until < romeNow().date) el.hidden = true;

// ---------- The map loads from Google only after a tap ----------
for (const box of $$("[data-map]")) {
  $("button", box).addEventListener("click", () => {
    box.replaceChildren(make("iframe", { src: box.dataset.map, title: box.dataset.title, loading: "lazy", referrerPolicy: "no-referrer-when-downgrade" }));
  });
}

// ---------- Example sites: a tap that would ring someone shows a note ----------
let example = () => {};
if (cfg.demo) {
  let timer;
  const note = make("p", { className: "toast", role: "status", hidden: true });
  document.body.append(note);
  example = (what) => {
    note.textContent = cfg.demo[what];
    note.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => (note.hidden = true), 4000);
  };
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-demo]");
    if (!el) return;
    e.preventDefault();
    example(el.dataset.demo);
  });
}

// ---------- The monthly count: which button was tapped, never by whom ----------
// Each button counts once for every page opened, so two taps on the same one
// are still one request. Nothing is kept in the visitor's browser.
const counted = new Set();
// The example of the count (count-try.js) shows this page on a phone: there a tap stays in that window and opens nothing.
const inTryOut = Boolean(cfg.demo) && self !== top && self.name === "fatto-conto";
function tap(kind) {
  const again = counted.has(kind);
  counted.add(kind);
  if (inTryOut) parent.postMessage({ tap: kind, again }, location.origin);
  else if (cfg.count && !again) navigator.sendBeacon("/api/conta", kind);
}
if (cfg.count || inTryOut) {
  document.addEventListener("click", (e) => {
    // Taps by a program don't count.
    const a = e.isTrusted && e.target.closest("a[href]");
    const kind = a && (a.dataset.tap || tapOf(a.href, cfg.online));
    if (!kind) return;
    tap(kind);
    if (!inTryOut || a.dataset.demo) return;
    e.preventDefault();
    example(kind);
  }, true);
}

// The bar at the bottom of a phone steps aside while the form itself is on screen.
const bar = $(".bar");
const asks = $$("form.ask");
if (bar && asks.length) {
  const seen = new Set();
  const watch = new IntersectionObserver((list) => {
    for (const x of list) seen[x.isIntersecting ? "add" : "delete"](x.target);
    bar.classList.toggle("away", seen.size > 0);
  }, { rootMargin: "0px 0px -15% 0px" });
  asks.forEach((form) => watch.observe(form));
}

// Close the language menu when the visitor taps elsewhere.
document.addEventListener("click", (e) => {
  for (const d of $$("details.lang[open]")) if (!d.contains(e.target)) d.open = false;
});

// ---------- Request forms ----------

/**
 * A month to choose arrival and departure in, two taps in all.
 * A night that is taken can't be the first one, but the morning after the
 * night before it is still a good day to leave.
 */
function calendar(box, changed) {
  const today = romeNow().date;
  const pick = $("#q-room", box.closest("form"));
  const idOf = (option) => Number(option?.dataset.id || 0);
  const taken = { full: cfg.full, special: cfg.special, rooms: pick ? [...pick.options].map(idOf).filter(Boolean) : [] };
  const room = () => idOf(pick?.selectedOptions[0]);
  const busy = (date) => isFull(date, room(), taken);
  /** The first night from today on that the whole hotel still has, if tonight is gone. */
  const free = () => {
    if (!isFull(today, 0, taken)) return null;
    for (let i = 1; i <= 540; i++) if (!isFull(plusDays(today, i), 0, taken)) return plusDays(today, i);
    return null;
  };
  const soon = free();
  // In the last days of a month people book for the next one.
  let month = [plusDays(today, 3), soon || today].sort()[1].slice(0, 7);
  let from = null;
  let to = null;
  let gone = null; // the night that made us refuse the dates just chosen
  const label = make("p", { className: "cal-month" });
  label.setAttribute("aria-live", "polite");
  const arrow = (n, text, d) => {
    const b = make("button", { type: "button", className: "cal-go" });
    b.setAttribute("aria-label", text);
    b.innerHTML = `<svg class="i flip" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
    b.addEventListener("click", () => {
      const [y, m] = month.split("-").map(Number);
      month = new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
      draw();
    });
    return b;
  };
  const back = arrow(-1, w.before, "M15 5l-7 7 7 7");
  const ahead = arrow(1, w.after, "M9 5l7 7-7 7");
  const grid = make("div", { className: "cal-grid" });
  const sum = make("p", { className: "cal-sum" });
  sum.setAttribute("aria-live", "polite");
  const note = make("p", { className: "cal-note", hidden: true });
  note.setAttribute("aria-live", "polite");
  if (soon) {
    // "Full" only when it is: a hotel that is closed tonight just says when it is back.
    const shut = isFull(today, 0, { special: cfg.special });
    box.append(make("p", { className: "free", textContent: [shut ? "" : w.fullTonight, fill(w.nextFree, { d: dayName(soon, cfg.locale) })].filter(Boolean).join(" ") }));
  }
  box.append(make("div", { className: "cal-top" }, back, label, ahead), grid, note, sum);

  function draw() {
    const first = `${month}-01`;
    label.textContent = new Intl.DateTimeFormat(cfg.locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${first}T12:00:00Z`));
    back.disabled = month <= today.slice(0, 7);
    ahead.disabled = month >= plusDays(today, 540).slice(0, 7);
    const cells = Array.from({ length: 7 }, (_, d) => make("span", { className: "cal-wd", textContent: new Intl.DateTimeFormat(cfg.locale, { weekday: "narrow", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, 1 + d))) }));
    for (let i = 0; i < weekday(first); i++) cells.push(make("span"));
    let key = false; // is there a crossed-out night to explain?
    for (let date = first; date.startsWith(month); date = plusDays(date, 1)) {
      const full = date >= today && busy(date);
      const leave = from && !to && date > from && !takenNight(from, date, room(), taken);
      const b = make("button", { type: "button", textContent: Number(date.slice(8)), disabled: date < today || (full && !leave && date !== to) });
      b.dataset.date = date;
      b.setAttribute("aria-label", full ? `${dayName(date, cfg.locale)}, ${w.busy}` : dayName(date, cfg.locale));
      b.setAttribute("aria-pressed", String(date === from || date === to));
      if (full) b.classList.add("full");
      key ||= full;
      if (date === from) b.classList.add("from");
      if (date === to) b.classList.add("to");
      if (from && to && date > from && date < to) b.classList.add("in");
      if (date === today) b.classList.add("today");
      cells.push(b);
    }
    grid.replaceChildren(...cells);
    const n = from && to ? nights(from, to) : 0;
    const [one, many] = JSON.parse(box.dataset.nights);
    sum.textContent = n ? `${dayName(from, cfg.locale, "short")} → ${dayName(to, cfg.locale, "short")} · ${n === 1 ? one : fill(many, { n })}` : from ? `${box.dataset.arrive}: ${dayName(from, cfg.locale)}` : "";
    sum.classList.toggle("ready", Boolean(n));
    note.textContent = gone ? fill(w.busyNight, { d: dayName(gone, cfg.locale) }) : key ? w.busyKey : "";
    note.classList.toggle("told", Boolean(gone));
    note.hidden = !note.textContent;
  }
  grid.addEventListener("click", (e) => {
    const date = e.target.dataset?.date;
    if (!date) return;
    gone = from && !to && date > from ? takenNight(from, date, room(), taken) : null;
    if (from && !to && date > from && !gone) to = date;
    else if (!busy(date)) [from, to] = [date, null];
    else return;
    draw();
    $(`[data-date="${date}"]`, grid)?.focus();
    changed({ nights: from && to ? nights(from, to) : 0 });
  });
  // Another room can be taken on nights when the first one was free.
  pick?.addEventListener("change", () => {
    gone = from ? takenNight(from, to || plusDays(from, 1), room(), taken) : null;
    if (gone) [from, to] = [null, null];
    draw();
    changed({ nights: from && to ? nights(from, to) : 0 });
  });
  draw();
  const [one, many] = JSON.parse(box.dataset.nights);
  return () => {
    const n = from && to ? nights(from, to) : 0;
    const say = (locale, a, b, c) => [[a, from && dayName(from, locale)], [b, to && `${dayName(to, locale)}${n ? ` (${c})` : ""}`]];
    return {
      missing: from ? (to ? "" : box.dataset.leave) : box.dataset.arrive,
      focus: () => $("button:not([disabled])", grid)?.focus(),
      values: { arrival: from, departure: to },
      lines: say(cfg.locale, box.dataset.arrive, box.dataset.leave, n === 1 ? one : fill(many, { n })),
      italian: say("it-IT", "arrivo", "partenza", n === 1 ? "1 notte" : `${n} notti`),
    };
  };
}

/** Days and times to choose from, drawn from the opening hours. */
function dayAndTime(days, times, changed) {
  let time = null;
  const now = romeNow();
  const chips = (box, list, chosen, name, pick) =>
    $(".chips", box).replaceChildren(
      ...list.map((x) => {
        const b = make("button", { type: "button", className: "chip", textContent: name(x) });
        b.setAttribute("aria-pressed", String(x === chosen));
        b.addEventListener("click", () => pick(x));
        return b;
      })
    );
  const long = askDays(cfg.hours, cfg.special, now, 21, "any" in days.dataset ? [] : cfg.full);
  let date = long[0] || null; // the first free day is already chosen: one tap less
  if (!date) $(".chips", days).before(make("p", { className: "free", textContent: w.noDays }));
  let more = false;
  function draw(focus) {
    const shown = more ? long : long.slice(0, 5);
    chips(days, shown, date, (d) => dayName(d, cfg.locale, "short"), (d) => {
      date = d;
      if (time && !askTimes(date, cfg.hours, cfg.special, now).includes(time)) time = null;
      draw([days, d, shown.indexOf(d)]);
      changed({ date, time });
    });
    if (!more && long.length > 5) {
      const b = make("button", { type: "button", className: "chip quiet", textContent: w.another });
      b.addEventListener("click", () => {
        more = true;
        draw([days, null, 5]);
      });
      $(".chips", days).append(b);
    }
    times.hidden = !date;
    if (date) {
      const list = askTimes(date, cfg.hours, cfg.special, now);
      chips(times, list, time, (t) => timeName(t, cfg.lang), (t) => {
        time = t;
        draw([times, t, list.indexOf(t)]);
        changed({ date, time });
      });
    }
    if (focus) $$(".chip", focus[0])[focus[2]]?.focus({ preventScroll: true });
  }
  draw();
  const label = (box) => $(".lab", box).textContent;
  return () => ({
    missing: date ? (time ? "" : label(times)) : label(days),
    focus: () => $(".chip", date ? times : days)?.focus(),
    lines: [[label(days), date && dayName(date, cfg.locale)], [label(times), time && timeName(time, cfg.lang)]],
    italian: [["", date && dayName(date, "it-IT")], ["ore", time]],
  });
}

// ---------- The picture beside the form answers what the visitor does ----------
const REACT = {
  // One lit window for each night.
  hotel(scene, { nights: n }) {
    if (n === undefined) return;
    $$(".win", scene).forEach((el) => el.classList.toggle("lit", Number(el.style.getPropertyValue("--i")) < Math.max(n, 1)));
    scene.classList.toggle("booked", n > 0);
  },
  // The sun stands where it will be at the chosen time.
  dentist(scene, { time }) {
    if (!time) return;
    const h = toMinutes(time) / 60;
    scene.style.setProperty("--sun", Math.min(1, Math.max(0, (h - 8) / 11)).toFixed(2));
    scene.dataset.part = h < 12 ? 0 : h < 17 ? 1 : 2;
  },
  // Each answer lifts the car a step higher.
  garage(scene, _, form) {
    const inputs = $$("input[required]", form);
    const full = inputs.filter((x) => x.value.trim().length > 1).length;
    scene.style.setProperty("--up", (full / inputs.length).toFixed(2));
    scene.classList.toggle("high", full === inputs.length);
  },
};
for (const scene of $$('[data-scene="hotel"]')) REACT.hotel(scene, { nights: 0 });

// "First free slot: Tuesday 5 January", when the days before it are full.
for (const el of $$("[data-free]")) {
  const day = firstFree(cfg.hours, cfg.special, romeNow(), cfg.full);
  if (day) el.textContent = fill(w.firstFree, { d: dayName(day, cfg.locale) });
  el.hidden = !day;
}

for (const form of $$("form.ask")) {
  const scene = $(`[data-scene]`, form.closest(".hero") || form);
  const readers = [];
  const react = (state) => scene && REACT[scene.dataset.scene]?.(scene, state, form);
  // The parts of the form, in the order they are shown.
  for (const el of $$("[data-cal], .pick[data-days], .f:not(.pick), input[type=hidden]", form)) {
    if (el.matches("[data-cal]")) readers.push(calendar(el, react));
    else if (el.matches(".pick")) readers.push(dayAndTime(el, $("[data-times]", form), react));
    else if (el.matches("input")) readers.push(() => ({ lines: [[el.dataset.label, el.value]], italian: [[el.dataset.it, el.value]] }));
    else {
      const label = $("label", el);
      const input = $("input, select", el);
      input.addEventListener("input", () => react({}));
      readers.push(() => {
        const value = input.value.trim();
        const option = input.selectedOptions?.[0];
        return { missing: input.required && !value ? label.textContent.replace(/\?$/, "") : "", focus: () => input.focus(), values: option ? { [input.name]: option.dataset.id } : {}, lines: [[label.dataset.say || label.textContent.replace(/\?$/, ""), value]], italian: [[label.dataset.it, option ? option.dataset.it : value]] };
      });
    }
  }
  react({});
  const missing = $(".missing", form);
  const done = $(".done", form);
  const show = (el, ...kids) => {
    el.replaceChildren(...kids);
    el.hidden = !kids.length;
  };
  form.addEventListener("input", () => show(missing));
  form.addEventListener("click", (e) => e.target.closest(".chip, [data-date]") && show(missing));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const parts = readers.map((read) => read());
    const gap = parts.find((p) => p.missing);
    if (gap) {
      show(done);
      show(missing, fill(w.missing, { x: gap.missing }));
      gap.focus();
      return;
    }
    show(missing);
    const text = compose({
      hello: form.dataset.hello,
      lines: parts.flatMap((p) => p.lines),
      italian: cfg.lang === "it" ? null : [["", form.dataset.helloIt], ...parts.flatMap((p) => p.italian)],
      tag: cfg.tag,
    });
    const way = e.submitter?.dataset.way;
    const mail = way === "mail";
    const url = mail ? email(cfg.mail || "", form.dataset.helloIt, text)
      : way === "online" ? fill(cfg.online, Object.assign({}, ...parts.map((p) => p.values)))
      : whatsapp(cfg.wa, text);
    tap(mail ? "mail" : way === "online" ? "book" : "chat");
    scene?.classList.add("sent");
    if (inTryOut) return example(mail ? "mail" : "chat");
    if (mail) location.href = url;
    else window.open(url, "_blank", "noopener");
    show(done, way === "online" ? "" : `${mail ? w.mailOpen : w.open} `, make("a", { href: url, target: mail ? "" : "_blank", rel: "noopener", textContent: w.again }));
  });
}

// ---------- The gym's timetable ----------
const board = $("[data-board]");
if (board) {
  const data = { ...cfg, w: cfg.board };
  const tabs = $$("[role=tab]", board);
  const panel = $("[role=tabpanel]", board);
  const weekFrom = (now) => weekOf(cfg.slots, cfg.changes, now.date, cfg.special);
  let day = openingDay(weekFrom(romeNow()), data, romeNow());
  const draw = () => {
    const now = romeNow();
    const week = weekFrom(now);
    tabs.forEach((tab, i) => {
      tab.textContent = dayLabel(i, week[i].date, data);
      tab.setAttribute("aria-selected", String(i === day));
      tab.tabIndex = i === day ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", `tab-${day}`);
    panel.innerHTML = lessonsHtml(week[day], data, day === 0 ? now : null);
  };
  const choose = (i) => {
    day = (i + tabs.length) % tabs.length;
    draw();
    panel.classList.remove("in");
    void panel.offsetWidth;
    panel.classList.add("in");
  };
  tabs.forEach((tab, i) => tab.addEventListener("click", () => choose(i)));
  $("[role=tablist]", board).addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    choose(day + step);
    tabs[day].focus();
  });
  draw();
  setInterval(() => !panel.contains(document.activeElement) && draw(), 60000);
}

// The next visit, saved in the visitor's own calendar: only on that page.
if (cfg.recall) import("./recall-page.js").then((m) => m.start($("[data-recall]"), cfg.recall, example));

// The next lessons on the page of a class or a trainer.
for (const list of $$(".times")) {
  const rows = nextHtml({ ...cfg, w: cfg.board }, list.dataset, romeNow());
  if (rows) list.innerHTML = rows;
}
