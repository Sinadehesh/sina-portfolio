// The monthly count: how many requests started from the website.
//
// A request starts with a tap on WhatsApp, the phone number, the email or the
// online booking. "Directions" is shown apart, because it is not a request.
// We count taps, so no sentence here may say "calls" or "customers".
//
// Used by the business's server (count/src/index.js), by the staff's page
// (desk-count.js) and by the example (count-try.js).

import { dayName, fill } from "./message.js";

export const ASKS = ["chat", "call", "mail", "book"];
export const TAPS = [...ASKS, "route"];
const SHOWN = 6; // months on the staff's page

/** The requests of a month, without the directions. */
export const sumOf = (m) => ASKS.reduce((n, k) => n + (m?.[k] || 0), 0);

/** "2027-01" and 2 -> ["2026-12", "2027-01"] */
export function monthsTo(month, n) {
  const [y, m] = month.split("-").map(Number);
  return Array.from({ length: n }, (_, i) => new Date(Date.UTC(y, m - n + i, 1)).toISOString().slice(0, 7));
}

/**
 * The last months, oldest first, each with its numbers.
 * rows:  [{ month: "2027-01", kind: "chat", n: 12 }]
 * since: the day the count began. Months before it are left out: a zero
 *        there would look as if nobody had asked.
 */
export function countView(rows, since, today) {
  const months = monthsTo(today.slice(0, 7), SHOWN).filter((m) => m >= since.slice(0, 7));
  return { since, months: months.map((month) => ({ month, ...Object.fromEntries(rows.filter((r) => r.month === month).map((r) => [r.kind, r.n])) })) };
}

// ---------- in words ----------

/** Each list: none, one, more. */
export const COUNT = {
  it: {
    title: "Il conto del mese", h: "Richieste dal sito", bars: "Mese per mese", bar: "{month}: {n}",
    kinds: { chat: "WhatsApp", call: "Telefono", mail: "Email", book: "Prenotazione online" },
    now: ["{month}: per ora dal sito non è partita nessuna richiesta.", "{month}, finora: dal sito è partita 1 richiesta.", "{month}, finora: dal sito sono partite {n} richieste."],
    then: ["{month}: dal sito non è partita nessuna richiesta.", "{month}: dal sito è partita 1 richiesta.", "{month}: dal sito sono partite {n} richieste."],
    was: ["{in} non ce n’erano.", "{in} era 1.", "{in} erano {n}."],
    route: ["", "Strada per venire: aperta 1 volta.", "Strada per venire: aperta {n} volte."], taps: "Tocchi: {parts}",
    in: "a {month}", soFar: "{in}, finora", all: "in tutto {month}", began: "Contiamo dal {day}.",
    note: "Contiamo i tocchi sui pulsanti del sito, non le persone.", own: "Quelli fatti da questo dispositivo non contano.",
    ask: "Per sapere come va questo mese scrivi CONTO.",
    demo: {
      strip: "Esempio di Fatto!: i numeri di partenza sono inventati e i tuoi tocchi restano in questo browser.",
      h: "Quante richieste arrivano dal sito?", p: "Tocca WhatsApp, il telefono o la strada sul sito d’esempio: il conto sale subito.", site: "Il sito d’esempio di {name}", desk: "Quello che vedi tu",
      way: "Strada", again: "Già contato: ogni pulsante conta una volta per pagina aperta.", next: "Il 1° {month} ti arriva da solo", look: "Guarda il conto: ora {n}",
    },
  },
  en: {
    title: "The monthly count", h: "Requests from the website", bars: "Month by month", bar: "{month}: {n}",
    kinds: { chat: "WhatsApp", call: "Phone", mail: "Email", book: "Online booking" },
    now: ["{month}: no requests have started from the website so far.", "{month} so far: 1 request started from the website.", "{month} so far: {n} requests started from the website."],
    then: ["{month}: no requests started from the website.", "{month}: 1 request started from the website.", "{month}: {n} requests started from the website."],
    was: ["{in} there were none.", "{in} there was 1.", "{in} there were {n}."],
    route: ["", "Directions: opened once.", "Directions: opened {n} times."], taps: "Taps: {parts}",
    in: "in {month}", soFar: "{in} so far", all: "in all of {month}", began: "Counting since {day}.",
    note: "We count taps on the website’s buttons, not people.", own: "Taps from this device don’t count.",
    ask: "To see how this month is going write COUNT.",
    demo: {
      strip: "Example by Fatto!: the starting numbers are made up and your taps stay in this browser.",
      h: "How many requests come from the website?", p: "Tap WhatsApp, the phone or directions on the example website: the count goes up at once.", site: "The example website of {name}", desk: "What you see",
      way: "Directions", again: "Already counted: each button counts once for every page opened.", next: "On 1 {month} it comes to you by itself", look: "See the count: now {n}",
    },
  },
};

const LOCALE = { it: "it-IT", en: "en-GB" };
/** Which of three sentences fits a number: none, one, more. */
const pick = (list, n) => list[Math.min(n, 2)];
const upper = (text) => text[0].toUpperCase() + text.slice(1);

export const monthName = (month, lang, style = "long") => new Intl.DateTimeFormat(LOCALE[lang], { month: style, timeZone: "UTC" }).format(new Date(`${month}-15T12:00:00Z`));
/** "a dicembre", "ad agosto" (Italian adds a d before another a); "in December". */
export const inMonth = (month, lang) => fill(COUNT[lang].in, { month: monthName(month, lang) }).replace(/^a (?=a)/, "ad ");
/** The day the count began, when a month was not counted from its first day; else "". */
export const beganIn = (since, month, lang) => (since.startsWith(month) && !since.endsWith("-01") ? fill(COUNT[lang].began, { day: dayName(since, LOCALE[lang], "date") }) : "");
export const routeLine = (m, lang) => fill(pick(COUNT[lang].route, m?.route || 0), { n: m?.route || 0 });

/**
 * One month in a few lines, for the owner's chat. The month before it is named
 * only when all of it was counted.
 */
export function countNote(lang, { since, months }, month, today) {
  const t = COUNT[lang];
  const at = months.findIndex((m) => m.month === month);
  const [m, before] = [months[at] || {}, months[at - 1]];
  const running = today.startsWith(month);
  const n = sumOf(m);
  const first = `📊 ${fill(pick(running ? t.now : t.then, n), { month: upper(monthName(month, lang)), n })}`;
  const parts = n ? fill(t.taps, { parts: ASKS.filter((k) => m[k]).map((k) => `${t.kinds[k]} ${m[k]}`).join(" · ") }) : "";
  const whole = before && !beganIn(since, before.month, lang);
  const was = whole ? fill(pick(t.was, sumOf(before)), { in: upper(running ? fill(t.all, { month: monthName(before.month, lang) }) : inMonth(before.month, lang)), n: sumOf(before) }) : "";
  return [[first, parts, routeLine(m, lang)], [was || beganIn(since, month, lang)], [running ? "" : t.ask]].map((x) => x.filter(Boolean).join("\n")).filter(Boolean).join("\n\n");
}
