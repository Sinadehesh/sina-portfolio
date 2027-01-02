// The next visit, saved by the customers themselves in the calendar of their
// own phone: a dentist's next check-up, or a car's inspection, service and tyres.
//
// The customer scans the sign at the desk and chooses when. On that day their
// own phone reminds them, with the business's name, its number and a message
// ready to send. Nobody at the business writes anything, nothing is stored
// here, and there is no message to pay for.
//
// The same code runs on the website's server and in the visitor's browser
// (recall-page.js), so both always show the same dates.

import { plusDays, plusMonths, rowsOn, toMinutes, toTime } from "./when.js";
import { compose, whatsapp, dayName, timeName, fill } from "./message.js";
import { recallWords } from "./recall-text.js";

/**
 * What a customer can save.
 * after:  so many months from today
 * months: or a month they choose, this many months ahead at most
 * due:    it has to be done by the end of that month, so the phone speaks up at its beginning
 * from:   a day of the year: tyres can be changed from 15 April and from 15 October
 */
export const RECALL = {
  dentist: [{ what: "check", after: [6, 12], months: 24 }],
  garage: [
    { what: "inspection", after: [24], months: 48, due: true },
    { what: "service", after: [6, 12] },
    { what: "tyres", from: { summer: "04-15", winter: "10-15" } },
  ],
};

/** Public holidays with a fixed date: nobody books a check-up on New Year's Day. */
const HOLIDAYS = ["01-01", "01-06", "04-25", "05-01", "06-02", "08-15", "10-04", "11-01", "12-08", "12-25", "12-26"];

/** The one that moves: Easter Monday (the usual sum for the Gregorian calendar). */
export function easterMonday(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
  const n = d + e - 7 * Math.floor((a + 11 * d + 22 * e) / 451) + 114;
  return plusDays(`${year}-0${Math.floor(n / 31)}-${String((n % 31) + 1).padStart(2, "0")}`, 1);
}
const holiday = (date) => HOLIDAYS.includes(date.slice(5)) || date === easterMonday(Number(date.slice(0, 4)));
const HOUR = "10:00"; // when the phone speaks up, if the business is open then
const MINUTES = 15;

// ---------- Which day ----------

const lastOf = (month) => plusDays(`${plusMonths(month, 1)}-01`, -1);
const later = (a, b) => (a > b ? a : b);

/** The same day so many months later; the last one of the month when it is too short. */
function sameDay(date, n) {
  const month = plusMonths(date.slice(0, 7), n);
  const day = `${month}-${date.slice(8)}`;
  return day > lastOf(month) ? lastOf(month) : day;
}

/** The first day from this one on that the business is open, and the hour the phone speaks up. */
function openDay(from, { hours, special }) {
  for (let i = 0; i < 60; i++) {
    const date = plusDays(from, i);
    const rows = !special[date] && holiday(date) ? [] : rowsOn(date, hours, special);
    if (rows.length) return { date, time: rows.some(([a, b]) => a <= HOUR && (HOUR < b || b <= a)) ? HOUR : rows[0][0] };
  }
  return { date: from, time: HOUR };
}

/** The months a customer can choose from. */
export const monthsFor = (kind, today) => Array.from({ length: kind.months || 0 }, (_, i) => plusMonths(today.slice(0, 7), i + 1));

/**
 * The day a choice stands for: { date, time, by }, or null when it isn't one we offer.
 * when: "6" (months from today), "2027-07" (a month), "winter" or "summer"
 * by:   the last day to have it done, for what the law wants by the end of a month
 */
export function dayOf(v, what, when, today) {
  const kind = RECALL[v.trade]?.find((k) => k.what === what);
  if (!kind) return null;
  const tomorrow = plusDays(today, 1);
  if (kind.from?.[when]) {
    const days = [0, 1].map((n) => `${Number(today.slice(0, 4)) + n}-${kind.from[when]}`);
    return openDay(days.find((d) => d > today), v);
  }
  const n = /^\d\d?$/.test(when) && kind.after?.includes(Number(when)) ? Number(when) : 0;
  const month = n ? plusMonths(today.slice(0, 7), n) : monthsFor(kind, today).find((m) => m === when);
  if (!month) return null;
  if (!kind.due) return openDay(n ? sameDay(today, n) : `${month}-01`, v);
  // Closed for the whole month, as some are in August: then the month before, or it would be too late.
  const first = openDay(`${month}-01`, v);
  const day = first.date > lastOf(month) ? openDay(later(tomorrow, `${plusMonths(month, -1)}-01`), v) : first;
  return { ...day, by: lastOf(month) };
}

// ---------- What goes into the calendar ----------

const monthName = (date, locale) => new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date.slice(0, 7)}-01T12:00:00Z`));
const fullDate = (date, locale) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));

/**
 * The entry for one choice, or null.
 * v: the business, as recall pages know it: { trade, lang, locale, name, wa, phone, site, place, tag, hours, special }
 */
export function eventOf(v, what, when, today) {
  const day = dayOf(v, what, when, today);
  if (!day) return null;
  const key = what === "tyres" ? when : what;
  const w = recallWords(v.lang, v.trade);
  const { ask, event } = w.what[key];
  const italian = w.lang === "it" ? null : [["", recallWords("it", v.trade).what[key].ask]];
  const url = whatsapp(v.wa, compose({ hello: ask, lines: [], italian, tag: v.tag }));
  const by = day.by ? fill(w.by, { d: fullDate(day.by, v.locale) }) : "";
  return {
    key, ...day, by, url,
    end: toTime(toMinutes(day.time) + MINUTES),
    title: fill(event, { name: v.name }),
    text: [by, `${w.chat}: ${url}`, `${w.call}: ${v.phone}`, v.site].filter(Boolean).join("\n"),
    place: v.place,
  };
}

const stamp = (date, time) => `${date.replace(/-/g, "")}T${time.replace(":", "")}00`;

/** The entry as a link that opens Google Calendar with everything filled in. */
export function googleLink(e) {
  const q = { action: "TEMPLATE", text: e.title, dates: `${stamp(e.date, e.time)}/${stamp(e.date, e.end)}`, ctz: "Europe/Rome", details: e.text, location: e.place };
  return `https://calendar.google.com/calendar/render?${Object.entries(q).map(([k, x]) => `${k}=${encodeURIComponent(x)}`).join("&")}`;
}

/** Lines of 75 bytes at most, and never half a letter: RFC 5545, 3.1. */
function fold(line) {
  const out = [""];
  const bytes = (x) => new TextEncoder().encode(x).length;
  for (const c of line) {
    if (bytes(out.at(-1)) + bytes(c) > (out.length > 1 ? 74 : 75)) out.push("");
    out[out.length - 1] += c;
  }
  return out.join("\r\n ");
}

/** The entry as a calendar file (.ics), which iPhones and every other calendar open. Saved twice, it is still one entry. */
export function icsOf(e, { host, now }) {
  const text = (x) => x.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", `PRODID:-//${host}//Promemoria//IT`, "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT", `UID:${e.key}-${e.date}@${host}`, `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, "")}`,
    // No time zone: it is that hour wherever the phone is.
    `DTSTART:${stamp(e.date, e.time)}`, `DTEND:${stamp(e.date, e.end)}`,
    `SUMMARY:${text(e.title)}`, `DESCRIPTION:${text(e.text)}`, `LOCATION:${text(e.place)}`, `URL:${e.url}`, "TRANSP:TRANSPARENT",
    "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${text(e.title)}`, "TRIGGER:PT0M", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR", "",
  ].map(fold).join("\r\n");
}

// ---------- What the page shows ----------

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const BELL = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21.500h4"/></svg>';

/** A leaf of a wall calendar: today's, or the chosen day's with the name of that day. */
const leaf = (date, v, today = "") =>
  `<div class="rc-leaf${today ? "" : " is-new"}" aria-hidden="true"><span>${esc(monthName(date, v.locale))}</span><b>${Number(date.slice(8))}</b><em>${esc(today || new Intl.DateTimeFormat(v.locale, { weekday: "long", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`)))}</em></div>`;

/** One way to save a date: a link that works without any program, or on an example website a plain button. */
function way(v, today, { what, when, google }, { cls, attrs = "", inside }) {
  if (v.demo) return `<button type="button" class="${cls}"${attrs}>${inside}</button>`;
  const href = google ? googleLink(eventOf(v, what, when, today)) : `${v.at}salva.ics?what=${what}&when=${when}`;
  return `<a class="${cls}"${attrs} href="${esc(href)}"${google ? ' target="_blank" rel="noopener"' : ""}>${inside}</a>`;
}
/** The same, as a button that the page remembers: it then shows what was saved. */
const choice = (v, today, pick, cls, inside) => way(v, today, pick, { cls, inside, attrs: ` data-what="${pick.what}" data-when="${pick.when}"` });

/** "Save the date", for the month a customer has chosen. */
export const ownMonth = (v, today, pick) => choice(v, today, pick, "btn", `<span>${esc(recallWords(v.lang, v.trade).save)}</span>`);

/**
 * The inside of the page.
 * google: the phone is an Android one: its calendar opens from a link, an iPhone's from a file
 * ready:  the browser program is running, so a month can be chosen too
 * saved:  { what, when } once the customer has tapped
 * On an example website nothing opens: the taps only show what happens.
 */
export function recallHtml(v, today, { google = false, ready = false, saved = null } = {}) {
  const w = recallWords(v.lang, v.trade);
  const e = saved && eventOf(v, saved.what, saved.when, today);
  if (e) {
    const more = (to, words) => way(v, today, { ...saved, google: to }, { cls: "rc-link", attrs: ' data-again=""', inside: esc(words) });
    return `${leaf(e.date, v)}<div class="rc-txt is-saved">
<p class="eyebrow">${esc(w.what[e.key].name)}</p><h1 tabindex="-1">${esc(dayName(e.date, v.locale))}</h1>
<p class="lede">${esc(google ? w.addGoogle : w.add)}</p>
<p class="rc-bell">${BELL}<span><small>${esc(fill(w.that, { t: timeName(e.time, w.lang) }))}</small> <b>${esc(e.title)}</b> ${esc([e.by, w.ready].filter(Boolean).join(" "))}</span></p>
<p class="rc-more">${more(google, w.again)}${more(!google, w.other)}</p>
<p><button type="button" class="btn line" data-back>${esc(w.back)}</button></p></div>`;
  }

  const big = (what, when, name, small) => choice(v, today, { what, when, google }, "rc-go", `<b>${esc(name)}</b><span>${esc(small)}</span>`);
  const groups = RECALL[v.trade].map((kind) => {
    const { what } = kind;
    // The change of season that comes first stands first.
    const list = kind.from
      ? Object.keys(kind.from).map((when) => ({ when, e: dayOf(v, what, when, today) })).sort((a, b) => a.e.date.localeCompare(b.e.date))
          .map(({ when, e }) => big(what, when, w.what[when].short, fill(w.from, { d: fullDate(`${e.date.slice(0, 5)}${kind.from[when]}`, v.locale) })))
      : kind.after.map((n) => {
          const m = monthName(dayOf(v, what, String(n), today).date, v.locale);
          return big(what, String(n), w.after[n], kind.due ? fill(w.next, { m }) : m);
        });
    const months = ready ? monthsFor(kind, today) : [];
    const own = months.length
      ? `<details class="rc-own"><summary>${esc(w.month)}</summary><div class="rc-pick"><div class="f"><label for="m-${what}">${esc(w.pick)}</label><select id="m-${what}" data-month="${what}">${months
          .map((m) => `<option value="${m}">${esc(monthName(m, v.locale))}</option>`)
          .join("")}</select></div>${ownMonth(v, today, { what, when: months[0], google })}</div></details>`
      : "";
    const name = RECALL[v.trade].length > 1 ? `<h2>${esc(what === "tyres" ? w.tyres : w.what[what].name)}</h2>` : "";
    return `<div class="rc-group">${name}<div class="rc-row">${list.join("")}</div>${own}</div>`;
  });
  return `${leaf(today, v, w.today)}<div class="rc-txt"><h1>${esc(w.title)}</h1><p class="lede">${esc(w.lede)}</p></div>
<div class="rc-all">${groups.join("\n")}<p class="small">${esc(w.note)}</p></div>`;
}
