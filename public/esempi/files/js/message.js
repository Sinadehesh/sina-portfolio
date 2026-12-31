// The text WhatsApp (or the email) opens with. The customer always sees it
// and sends it themselves: this site never sends or stores a request.

/**
 * hello:   the first line, in the visitor's language
 * lines:   [["Arrivo", "venerdì 9 gennaio"], ...]
 * italian: the same lines in Italian when the visitor reads another
 *          language, so the staff understand it at a glance; else null
 * tag:     only for example sites: "(Esempio Fatto!)"
 */
export function compose({ hello, lines, italian = null, tag = "" }) {
  const clean = (list) => list.filter(([, v]) => v).map(([k, v]) => (k ? `${k}: ${v}` : v));
  const out = [tag ? `${tag} ${hello}` : hello];
  const mine = clean(lines);
  if (mine.length) out.push("", ...mine);
  if (italian) {
    const [first = "", ...rest] = italian.filter(([, v]) => v).map(([k, v]) => (k ? `${k} ${v}` : v));
    // The first part is often a sentence of its own ("Ciao! Vorrei ... ."): the details then follow it.
    const own = /[.!?]$/.test(first);
    const details = rest.join(", ");
    const line = own ? [first, details && `${details[0].toUpperCase()}${details.slice(1)}.`].filter(Boolean).join(" ") : `${[first, ...rest].join(", ")}.`;
    if (first) out.push("", `In italiano: ${line}`);
  }
  return out.join("\n");
}

export const whatsapp = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
export const email = (address, subject, text) => `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

export const fill = (text, vars) => text.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));

/** "giovedì 8 gennaio", shorter ("gio 8"), or only the date ("8 gennaio"). */
export function dayName(date, locale, style = "long") {
  const how = { long: { weekday: "long", day: "numeric", month: "long" }, short: { weekday: "short", day: "numeric" }, date: { day: "numeric", month: "long" } }[style];
  const name = new Intl.DateTimeFormat(locale, { ...how, timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
  if (style === "short") return name.replace(/[.,،]/g, "");
  return locale.startsWith("fr") ? name.replace(/(^| )1 /, "$11er ") : name; // "vendredi 1er janvier"
}

/** "Dal 8 al 11 agosto" -> "Dall’8 all’11 agosto": before 8 and 11 Italian changes the word. */
export const elide = (text) => text.replace(/\b([Dd]?)al (?=(8|11)\b)/g, "$1all’");

/**
 * Days in a row, in words: "Dal 10 al 20 agosto", "28 December to 3 January".
 * texts: { dates: "Dal {a} al {b}", until: "Fino al {d}" } in the visitor's language
 * from:  the first day, or null when it has already begun ("Fino al 20 agosto")
 */
export function rangeName(from, to, locale, texts) {
  const it = (x) => (locale.startsWith("it") ? elide(x) : x);
  if (!from) return it(fill(texts.until, { d: dayName(to, locale, "date") }));
  if (from === to) return dayName(to, locale);
  const n = String(Number(from.slice(8)));
  const day = locale.startsWith("de") ? `${n}.` : locale.startsWith("fr") && n === "1" ? "1er" : n;
  return it(fill(texts.dates, { a: from.slice(0, 7) === to.slice(0, 7) ? day : dayName(from, locale, "date"), b: dayName(to, locale, "date") }));
}

/** "18:30" stays as it is, except in English: "6:30pm". */
export function timeName(hhmm, lang) {
  if (lang !== "en") return hhmm;
  const h = Number(hhmm.slice(0, 2)) % 24;
  const m = hhmm.slice(3);
  return `${h % 12 || 12}${m === "00" ? "" : `:${m}`}${h < 12 ? "am" : "pm"}`;
}

/** Inside a sentence: "alle 9:00", not "alle 09:00". */
export const timeInWords = (hhmm, lang) => timeName(hhmm, lang).replace(/^0(?=\d)/, "");

/**
 * What a tap on a link starts, for the monthly count (count.js): a message on
 * WhatsApp, a call, an email, or the booking system the business already uses
 * (online = its address). "" for every other link.
 */
export function tapOf(href, online = "") {
  const site = (url) => url.toLowerCase().split("/", 3).join("/");
  if (href.startsWith("tel:")) return "call";
  if (href.startsWith("mailto:")) return "mail";
  if (href.startsWith("https://wa.me/")) return "chat";
  return online && site(href) === site(online) ? "book" : "";
}
