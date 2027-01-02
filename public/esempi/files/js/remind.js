// The rules of the reminders: when each message goes out, what it says, and
// what happens after each answer. The same file runs on a real business's
// server and on the example page in the browser, so what you try there is
// what customers get. It knows nothing about WhatsApp or the database: both
// are handed in (see reminders() below).
//
// Times are Italian time, written "2027-01-14T10:00", so they can be compared
// as text. Nobody gets a message without a recorded yes.

import { plusDays, weekday, rowsOn, toMinutes, toTime } from "./when.js";
import { dayName, timeInWords, fill } from "./message.js";
import { sayings, LOCALE } from "./remind-text.js";

// ---------- what Meta charges (Italy, per delivered message, checked Dec 31, 2026) ----------

/** Euros. "service" = our answers inside a conversation: the first 1,000 a month are free. */
export const PRICE = { utility: 0.0248, marketing: 0.0658, service: 0.0248 };
export const FREE_SERVICE = 1000;
export const cost = (n) => (n.utility || 0) * PRICE.utility + (n.marketing || 0) * PRICE.marketing + Math.max(0, (n.service || 0) - FREE_SERVICE) * PRICE.service;

// ---------- the messages that start a conversation ----------

/** What each trade can remind of. "due" kinds belong to a car. */
export const KINDS = { dentist: ["visit"], garage: ["check", "service", "winter", "summer"], hotel: ["before", "after"], gym: ["miss", "place"] };
const DUE = KINDS.garage;

/**
 * body: which words, buttons: [what it means, which words], links: buttons that
 * open a page. paid: how Meta counts it: a reminder of something agreed is
 * "utility", everything that invites is "marketing".
 */
const START = {
  visit: { body: ["visit"], buttons: [["yes", "visitYes"], ["no", "visitNo"]], paid: "utility" },
  before: { body: ["before"], paid: "utility" },
  after: { body: ["after"], links: ["review", "site"], paid: "marketing" },
  miss: { body: ["miss"], buttons: [["yes", "missYes"], ["other", "offerOther"], ["no", "missNo"]], paid: "marketing" },
  place: { body: ["place"], buttons: [["yes", "placeYes"], ["no", "placeNo"]], paid: "marketing" },
};
for (const k of DUE) {
  START[k] = { body: [k, "slot"], buttons: [["yes", "offerYes"], ["other", "offerOther"], ["no", "dueNo"]], paid: "marketing" };
  START[`${k}_call`] = { body: [k, "noSlot"], buttons: [["call", "callYes"], ["no", "dueNo"]], paid: "marketing" };
}

/** The words that are the same for every customer: [venue], [phone], [before]. */
const fixed = (text, venue, lang) => text.replace(/\[(\w+)\]/g, (_, k) => (k === "venue" ? venue.name : k === "phone" ? venue.phone : (k === "before" && (venue.before?.[lang] || venue.before?.en || venue.before?.it)) || ""));

/** "Ciao {name}, ..." -> { body: "Ciao {{1}}, ...", names: ["name"] }: the way Meta writes it. */
function numbered(text) {
  const names = [];
  const body = text.replace(/\{(\w+)\}/g, (_, k) => `{{${names.includes(k) ? names.indexOf(k) + 1 : names.push(k)}}}`);
  return { body, names };
}

/** Every message Meta must approve once for this business, ready for tools/templates.mjs. */
export function templates(trade, venue) {
  const keys = KINDS[trade].flatMap((k) => (DUE.includes(k) ? [k, `${k}_call`] : [k]));
  return keys.flatMap((key) =>
    venue.languages.filter((lang) => sayings(trade, lang).lang === lang).map((lang) => {
      const s = sayings(trade, lang);
      const { body, names } = numbered(fixed(START[key].body.map((k) => s[k]).join(" "), venue, lang));
      return {
        key, lang, body, names, paid: START[key].paid, foot: s.foot,
        buttons: (START[key].buttons || []).map(([, k]) => s[k]),
        links: (START[key].links || []).map((k) => ({ text: s[k], url: venue[k] })).filter((l) => l.url),
      };
    })
  );
}

/** An invitation that could not be delivered is not worth a call; a reminder is. */
export const NO_CALL = ["after", "miss", "place"];

/** What send() returns when a message was only pretended: it is not counted, because nobody pays for it. */
export const TRIAL = "trial";

// ---------- days and hours ----------

const DAY_STARTS = 9 * 60; // nobody is written to before 9:00 ...
const DAY_ENDS = 20 * 60; // ... or after 20:00
const MORNING = 10 * 60;
const QUIET_DAYS = 7; // days between two promotional messages to the same person
export const ASK_AT_MOST = 60; // people asked about one class, so a slip of the finger never costs much

export const stamp = (date, minutes) => `${date}T${toTime(minutes)}`;
const dateOf = (at) => at.slice(0, 10);
const timeOf = (at) => at.slice(11, 16);
/** A moment some minutes later or earlier, across midnight too. */
function shift(at, minutes) {
  const m = toMinutes(timeOf(at)) + minutes;
  const days = Math.floor(m / 1440);
  return stamp(plusDays(dateOf(at), days), m - days * 1440);
}
/** "2027-01" -> "2027-01-31": the day an inspection runs out. */
export function monthEnd(month) {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
}

/** The last moment at which this message still makes sense. */
function latest(item) {
  if (item.kind === "visit") return shift(`${item.date}T${item.time}`, -180);
  if (item.kind === "before") return `${item.date}T18:00`;
  if (item.kind === "after") return `${plusDays(item.until_date, 6)}T20:00`;
  if (item.kind === "place") return shift(item.slot, -60);
  if (item.kind === "miss") return "9999";
  return `${item.date}T20:00`; // a car: until the day it runs out
}

/** The last day on which a place still helps: an inspection and a change of tyres have a deadline, a service only a rough date. */
const lastDay = (item) => (["check", "winter", "summer"].includes(item.kind) ? item.date : "");

/**
 * When to send it: "2027-01-14T10:00", or null when it is too late to help.
 * cal: { hours, special } as in when.js. spread: a number that differs from
 * person to person, so thirty cars don't all get their message the same day.
 */
export function sendAt(item, now, cal, spread = 0) {
  const open = (d) => rowsOn(d, cal.hours, cal.special).length > 0;
  /** The nth open day, counting from d. */
  const openDay = (d, n) => {
    for (let i = 0; i < 90; i++, d = plusDays(d, 1)) if (open(d) && n-- <= 0) return d;
    return d;
  };
  const year = item.date?.slice(0, 4);
  let day;
  if (item.kind === "visit") {
    // The last open day before the visit, so someone reads the answer.
    day = plusDays(item.date, -1);
    for (let i = 0; i < 5 && !open(day); i++) day = plusDays(day, -1);
    if (!open(day)) day = plusDays(item.date, -1);
  } else if (item.kind === "before") day = plusDays(item.date, -2);
  else if (item.kind === "after") day = plusDays(item.until_date, 1);
  else if (item.kind === "check") day = openDay(`${item.date.slice(0, 7)}-01`, spread % 6);
  else if (item.kind === "service") day = openDay(plusDays(item.date, -14), 0);
  else if (item.kind === "winter") day = openDay(`${year}-10-15`, spread % 15); // winter tyres may go on from 15 October
  else if (item.kind === "summer") day = openDay(`${year}-04-15`, spread % 15); // and come off by 15 May
  else if (item.kind === "miss") {
    day = plusDays(item.date, 14 + (spread % 3));
    // Someone away for longer (a list pasted late): over a few days, not all at once.
    if (day <= now.date) day = plusDays(now.date, spread % 5);
  }
  else return stamp(now.date, now.minutes); // a free place: straight away
  const planned = stamp(day, MORNING);
  const at = decent(planned > stamp(now.date, now.minutes) ? planned : stamp(now.date, now.minutes), item.kind, cal);
  return at && at <= latest(item) ? at : null;
}

/** The first moment from "at" on when this kind of message may go out. */
function decent(at, kind, cal) {
  let date = dateOf(at);
  let minutes = toMinutes(timeOf(at));
  if (minutes < DAY_STARTS) minutes = DAY_STARTS;
  if (minutes >= DAY_ENDS) [date, minutes] = [plusDays(date, 1), MORNING];
  if (START[kind].paid === "marketing" && kind !== "place") {
    // Invitations rest on Sundays and on days when the business is closed
    // (a free place is offered by hand, on whatever day it comes up).
    for (let i = 0; i < 60 && (weekday(date) === 6 || !rowsOn(date, cal.hours, cal.special).length); i++) [date, minutes] = [plusDays(date, 1), MORNING];
  }
  return stamp(date, minutes);
}

// ---------- reading what people write ----------

const plain = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’'`]/g, " ").replace(/[^\p{L}\p{N}👍 ]/gu, " ").replace(/\s+/g, " ").trim();
const STOP = /^(stop|basta|ferma|fermati|fermate|cancellami|cancellatemi|disiscrivimi|unsubscribe|توقف|ايقاف|إيقاف)( (grazie|per favore|please|thanks))?$/;
const YES = /^(si|yes|yep|yeah|ok|okay|oki|sure|certo|confermo|perfetto|vengo|ci sono|va bene|da|نعم|اوكي|👍)( (si|ok|grazie|certo|confermo|perfetto|vengo|ci sono|va bene|lo prendo|vin|e bine|thanks|thank you|please|i m coming|i m in|that s fine|شكرا|👍))*$/;
const NO = /^(no|nope|non posso|non riesco|non vengo|non mi serve|non ora|i can t|i can t make it|can t|cannot|not now|nu|nu pot|لا|لا استطيع)( (no|grazie|non posso|non riesco|non vengo|mi dispiace|scusa|scusate|sorry|thanks|thank you|multumesc|شكرا))*$/;

const POLITE = /^(grazie|merci|danke|thanks|thank|multumesc|شكرا|ciao|hello|hi|hallo|bonjour|buongiorno|buonasera|bene|gentilissimi)( (mille|tante|a voi|a te|a presto|a domani|beaucoup|schon|sehr|vielmals|so much|you|very much|see you|soon|bye|grazie|ciao|buona giornata|buona serata|👍))*$/;

/** "Sì, vengo!" -> "yes"; "no grazie" -> "no"; "STOP" -> "stop"; "Grazie mille" -> "polite"; anything longer or unclear -> null, for a person to read. */
export function readAnswer(text) {
  const t = plain(text);
  return STOP.test(t) ? "stop" : YES.test(t) ? "yes" : NO.test(t) ? "no" : POLITE.test(t) ? "polite" : null;
}

/** The code in a first message ("... Codice K7M2 P9QX"), or "". */
export const codeIn = (text) => (/(?:codice|code|cod|الرمز)[:\s]+([A-HJKMNP-TV-Z2-9]{4})[\s-]?([A-HJKMNP-TV-Z2-9]{4})(?![A-Z0-9])/i.exec(String(text || ""))?.slice(1).join("") || "").toUpperCase();

/** The first message a customer sends: the words they say yes to, and their code. */
export const askText = (trade, lang, code) => {
  const s = sayings(trade, lang);
  return `${s.ask} ${s.code} ${code.slice(0, 4)} ${code.slice(4)}`;
};

/** "347 123 4567" -> "393471234567"; with 00 or + the country code is already there. "" when it can't be a mobile number. */
export function cleanPhone(raw) {
  const given = String(raw || "").trim();
  let n = given.replace(/\D/g, "");
  if (given.startsWith("+")) n = n.replace(/^0+/, "");
  else if (n.startsWith("00")) n = n.slice(2);
  else if (/^3\d{8,9}$/.test(n)) n = `39${n}`;
  if (n.startsWith("39") && !/^393\d{8,9}$/.test(n)) return "";
  return /^[1-9]\d{8,14}$/.test(n) ? n : "";
}

/** A time as people type it: "10:30", "10.30", "1030", "9", "2:30pm" -> "10:30". "" when it isn't one. */
export function readTime(text) {
  const m = /^(\d{1,2})(?:[:.,h ]?([0-5]\d))?(am|pm)?$/.exec(String(text || "").trim().toLowerCase().replace(/\s*([ap])\.?m\.?$/, "$1m"));
  if (!m) return "";
  let hour = Number(m[1]);
  if (m[3] && (hour < 1 || hour > 12)) return "";
  if (m[3]) hour = (hour % 12) + (m[3] === "pm" ? 12 : 0);
  return hour < 24 ? `${String(hour).padStart(2, "0")}:${m[2] || "00"}` : "";
}

const words = (name) => plain(name).split(" ").filter(Boolean);

/**
 * One line pasted from the entrance program or the diary: "Rossi Marco; 05/01/2027 18:30".
 * Returns { name, phone, date, time }, each "" when the line doesn't say it.
 */
export function readLine(line, today) {
  let rest = ` ${String(line).replace(/[\t;|]+/g, " ; ")} `;
  const take = (re) => {
    const m = re.exec(rest);
    if (m) rest = rest.replace(m[0], " ; ");
    return m;
  };
  let date = "";
  const iso = take(/(?<!\d)(20\d\d)-(\d\d)-(\d\d)(?!\d)/);
  const eu = !iso && take(/(?<!\d)(\d{1,2})[/.](\d{1,2})(?:[/.](20\d\d|\d\d))?(?![\d/])/);
  if (iso) date = `${iso[1]}-${iso[2]}-${iso[3]}`;
  else if (eu) date = `${eu[3] ? (eu[3].length === 2 ? `20${eu[3]}` : eu[3]) : today.slice(0, 4)}-${eu[2].padStart(2, "0")}-${eu[1].padStart(2, "0")}`;
  const hour = take(/(?<!\d)([01]?\d|2[0-3])[:.]([0-5]\d)(?::[0-5]\d)?(?!\d)/);
  const phone = cleanPhone(take(/(?<!\d)(?:\+|00)?\d[\d ]{7,16}\d(?!\d)/)?.[0] || "");
  const name = rest.replace(/[;,]+/g, " ").replace(/\s+/g, " ").trim();
  return { name: /\p{L}/u.test(name) ? name : "", phone, date: isDate(date) ? date : "", time: hour ? `${hour[1].padStart(2, "0")}:${hour[2]}` : "" };
}

/** The one person a pasted line means: by number, or by name in any order. null when nobody or more than one fits. */
export function whoIs(people, { name, phone }) {
  const byPhone = phone ? people.filter((p) => p.phone === phone) : [];
  if (byPhone.length === 1) return byPhone[0];
  const said = words(name);
  if (!said.length) return null;
  const fits = (byPhone.length ? byPhone : people).filter((p) => {
    const own = words(p.name);
    const [few, many] = own.length <= said.length ? [own, said] : [said, own];
    return few.length > 1 ? few.every((w) => many.includes(w)) : own.length === said.length && own[0] === said[0];
  });
  return fits.length === 1 ? fits[0] : null;
}

const isDate = (d) => /^20\d\d-\d\d-\d\d$/.test(d || "") && !Number.isNaN(Date.parse(`${d}T12:00:00Z`)) && new Date(`${d}T12:00:00Z`).toISOString().slice(0, 10) === d;
const isTime = (t) => /^([01]\d|2[0-3]):[0-5]\d$/.test(t || "");
const short = (x, max) => String(x ?? "").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/\s*[–—]\s*/g, ", ").replace(/\s+/g, " ").trim().slice(0, max);

// ---------- everything together ----------

/** What a button carries back to us: which reminder, which answer, which time. */
const payload = (item, what, slot = "", ref = 0) => ["r", item.id, what, slot, ref].join("|");
export function readPayload(text) {
  const [r, item, what, slot, ref] = String(text || "").split("|");
  return r === "r" && /^\d+$/.test(item) && ["yes", "no", "other", "call"].includes(what) ? { item: Number(item), do: what, slot: slot || "", ref: Number(ref) || 0 } : null;
}

/**
 * trade    dentist, garage, hotel or gym
 * venue    { name, phone, languages, before: { it: "..." }, review, site }
 * cal      { hours, special } as in when.js
 * store    where people and reminders are kept (remind/src/store.js, or the example page's own memory)
 * now()    { date, minutes } in Italy
 * send(person, message)   sends it; resolves to an id, or "" when it could not be sent
 * tell(what, facts)       tells the business at once
 * lessons()               gyms: the next seven days, [{ slot, ref, name: { it, en }, off, full }]
 * shared   true when the staff also read this number in their own WhatsApp app
 */
export function reminders({ trade, venue, cal, store, now, send, tell = async () => {}, lessons = async () => [], shared = false }) {
  const clock = () => {
    const n = now();
    return { ...n, at: stamp(n.date, n.minutes) };
  };
  const soon = (n) => shift(n.at, 180); // no time closer than three hours is ever offered
  const spoken = (person) => sayings(trade, person.lang);

  /** The words that change with each person. */
  function facts(person, { slot = "", what = "", month = "", since = "" }) {
    const s = spoken(person);
    const n = clock();
    const v = { name: person.name.split(" ")[0], what };
    if (slot) {
      const date = dateOf(slot);
      const d = date === n.date ? s.today : date === plusDays(n.date, 1) ? s.tomorrow : dayName(date, LOCALE[s.lang]);
      v.day = d;
      v.on = d === s.today || d === s.tomorrow ? d : fill(s.on, { d });
      if (timeOf(slot)) v.time = timeInWords(timeOf(slot), s.lang);
    }
    if (month) v.month = new Intl.DateTimeFormat(LOCALE[s.lang], { month: "long", timeZone: "UTC" }).format(new Date(`${month}T12:00:00Z`));
    if (since) {
      const days = Math.round((Date.parse(n.date) - Date.parse(since)) / 86400000);
      v.ago = s.ago[days > 31 ? 3 : Math.min(2, Math.max(0, Math.floor(days / 7) - 2))];
    }
    return v;
  }

  // ---------- first messages ----------

  async function begin(item, person, key, n, f) {
    // Marked as sent before it leaves: even if two timers meet, nobody gets it twice.
    if (!(await store.claim(item.id, n.at))) return false;
    const s = spoken(person);
    const text = fixed(START[key].body.map((k) => s[k]).join(" "), venue, s.lang);
    const v = facts(person, f);
    const id = await send(person, {
      key, lang: s.lang, text: fill(text, v), foot: s.foot, params: numbered(text).names.map((k) => v[k]),
      buttons: (START[key].buttons || []).map(([what, k]) => ({ text: s[k], payload: payload(item, what, f.slot, f.ref) })),
      links: (START[key].links || []).map((k) => ({ text: s[k], url: venue[k] })).filter((l) => l.url),
    });
    await store.saveItem({ ...item, state: id ? "sent" : "failed", sent_at: n.at, send_at: null, msg: id || "", slot: f.slot || "", ref: f.ref || item.ref, what: item.what || f.what || "", news: id || NO_CALL.includes(item.kind) ? "" : "failed" });
    if (!id) return false;
    if (id !== TRIAL) await store.count(n.date.slice(0, 7), START[key].paid);
    if (START[key].paid === "marketing") await store.savePerson({ ...person, promo: n.date });
    return true;
  }

  /** A car's next date: two years for an inspection, one for a service, then winter and summer tyres in turn. */
  async function follow(item, person, n) {
    const [y, m, d] = item.date.split("-").map(Number);
    const next = {
      check: () => ["check", monthEnd(`${y + 2}-${String(m).padStart(2, "0")}`)],
      service: () => ["service", new Date(Date.UTC(y + 1, m - 1, d)).toISOString().slice(0, 10)],
      winter: () => ["summer", `${y + 1}-05-15`],
      summer: () => ["winter", `${y}-11-15`],
    }[item.kind]?.();
    if (!next) return;
    const [kind, date] = next;
    const there = (await store.itemsOf(person.id)).some((i) => i.kind === kind && i.what === item.what && i.date >= date);
    if (!there) await store.saveItem(fresh(person, { kind, date, what: item.what }, n));
  }

  async function sendOne(item, n) {
    const { kind } = item;
    const person = await store.person(item.person);
    if (!person?.yes_at || !person.phone) return false;
    const end = async (state) => {
      await store.saveItem({ ...item, state, send_at: null });
      await follow(item, person, n);
      return false;
    };
    const later = async (at) => (await store.saveItem({ ...item, send_at: at }), false);
    if (n.at > latest(item)) return end("late");
    if (START[kind].paid === "marketing") {
      const rested = person.promo ? plusDays(person.promo, QUIET_DAYS) : "";
      if (kind === "place") {
        if (rested > n.date) return end("late");
      } else {
        const at = decent(rested > n.date ? stamp(rested, MORNING) : n.at, kind, cal);
        if (at > n.at) return at > latest(item) ? end("late") : later(at);
      }
    }
    if (kind === "visit") return begin(item, person, kind, n, { slot: `${item.date}T${item.time}` });
    if (kind === "before") return begin(item, person, kind, n, { slot: item.date });
    if (kind === "after") return begin(item, person, kind, n, {});
    if (DUE.includes(kind)) {
      const free = await nextPlace(n, "", item);
      const went = await begin(item, person, free ? kind : `${kind}_call`, n, { slot: free?.slot, what: item.what, month: item.date });
      await follow(item, person, n);
      return went;
    }
    if (kind === "miss") {
      const lesson = await nextLesson(n, "", item.ref);
      return lesson ? begin(item, person, kind, n, { slot: lesson.slot, ref: lesson.ref, what: nameOf(lesson, person), since: item.date }) : later(stamp(plusDays(n.date, 1), MORNING));
    }
    const left = (await store.places()).find((p) => p.slot === item.slot && p.ref === item.ref)?.n;
    return left ? begin(item, person, kind, n, { slot: item.slot, ref: item.ref, what: await className(item, person) }) : end("gone");
  }

  /** Sends what is due, a few at a time. The timer calls it every five minutes. Returns how many went out. */
  async function tick(max = 30) {
    const n = clock();
    if (n.minutes < DAY_STARTS || n.minutes >= DAY_ENDS) return 0;
    let sent = 0;
    for (const item of await store.due(n.at, max)) if (await sendOne(item, n)) sent++;
    return sent;
  }

  // ---------- times to offer ----------

  /** The first free place after that one, never past the deadline and never the time this person has just given up. */
  async function nextPlace(n, after, item) {
    const last = lastDay(item);
    return (await store.places()).filter((p) => !p.ref && p.n > 0 && p.slot > after && p.slot >= soon(n) && p.slot !== item.was && (!last || dateOf(p.slot) <= last)).sort((a, b) => a.slot.localeCompare(b.slot))[0];
  }

  const nameOf = (lesson, person) => lesson.name[spoken(person).lang] || lesson.name.it;
  const className = async (item, person) => {
    const l = (await lessons()).find((x) => x.ref === item.ref);
    return l ? nameOf(l, person) : item.what;
  };
  /** The next class from tomorrow on: the one this person likes, else one in the evening. "after": on a later day than that one. */
  async function nextLesson(n, after, ref) {
    const list = (await lessons()).filter((l) => !l.off && !l.full && dateOf(l.slot) > (after ? dateOf(after) : n.date)).sort((a, b) => a.slot.localeCompare(b.slot));
    return list.find((l) => l.ref === ref) || list.find((l) => timeOf(l.slot) >= "17:00") || list[0];
  }

  // ---------- answers ----------

  async function say(person, text, buttons = []) {
    const s = spoken(person);
    const id = await send(person, { key: "", lang: s.lang, text: fixed(text, venue, s.lang), buttons, links: [] });
    if (id && id !== TRIAL) await store.count(clock().date.slice(0, 7), "service");
    return id;
  }

  /** Offers the next time, or promises a call when there is none. */
  async function offer(item, person, after, lead) {
    const s = spoken(person);
    const n = clock();
    const gym = item.kind === "miss";
    const next = gym ? await nextLesson(n, after, item.ref) : await nextPlace(n, after, item);
    const begins = lead ? `${lead} ` : "";
    if (next) {
      const what = gym ? nameOf(next, person) : item.what;
      await store.saveItem({ ...item, slot: next.slot, ref: gym ? next.ref : item.ref, what });
      await say(person, begins + fill(s.offer, facts(person, { slot: next.slot, what })), [
        { text: s.offerYes, payload: payload(item, "yes", next.slot, gym ? next.ref : 0) },
        { text: s.offerOther, payload: payload(item, "other", next.slot, gym ? next.ref : 0) },
      ]);
      return "offer";
    }
    if (gym) {
      await store.saveItem({ ...item, state: "no" });
      await say(person, begins + s.bye);
      return "no";
    }
    await store.saveItem({ ...item, state: "call", slot: "", news: "call" });
    await say(person, begins + s.call);
    await tell("call", { person, item });
    return "call";
  }

  /** The time is theirs: note it down, thank them, tell the business. */
  async function settle(item, person, slot, ref, news) {
    const n = clock();
    const what = item.kind === "miss" || item.kind === "place" ? await className({ ...item, ref }, person) : item.what;
    let next = { ...item, state: "yes", slot, ref, what, news };
    if (item.kind === "visit" && news) {
      next = { ...next, date: dateOf(slot), time: timeOf(slot) };
      const again = sendAt(next, n, cal);
      // A new day further on gets its own reminder.
      if (again && dateOf(again) > n.date) next = { ...next, state: "wait", send_at: again, sent_at: null, msg: "" };
    }
    await store.saveItem(next);
    await say(person, fill(spoken(person).yes, facts(person, { slot, what })));
    if (news) await tell(news, { person, item: next });
    return "yes";
  }

  /** The place goes back on the list, if there is still time to give it to someone. */
  const giveBack = async (slot, ref, n) => (slot >= shift(n.at, 60) ? store.addPlace(slot, ref, 1) : null);

  async function visitAnswer(item, person, r, n) {
    const s = spoken(person);
    const own = `${item.date}T${item.time}`;
    const waiting = item.state === "free" || item.state === "call"; // they gave their time up already
    if (own < n.at && !waiting) {
      await say(person, s.late);
      return "late";
    }
    if (r.do === "yes" && r.slot === own && !waiting) return item.state === "yes" ? "yes" : settle(item, person, own, 0, "");
    if (r.do === "yes") {
      if (r.slot >= soon(n) && (await store.takePlace(r.slot, 0))) {
        // Changed again after a yes: the time they had is free for someone else.
        if (!waiting) await giveBack(own, 0, n);
        const was = waiting ? item.was : own;
        return settle({ ...item, was }, person, r.slot, 0, r.slot === was ? "back" : "moved");
      }
      return offer(item, person, r.slot, s.taken);
    }
    if (!waiting) {
      await giveBack(own, 0, n);
      item = { ...item, state: "free", was: own, send_at: null, news: "free" };
      await tell("free", { person, item });
      return offer(item, person, "", s.sorry);
    }
    // "I can't" pressed twice starts again from the first time; anything else means "a later one".
    return offer(item, person, r.slot === item.was ? "" : r.slot, "");
  }

  async function dueAnswer(item, person, r, n) {
    const s = spoken(person);
    const had = item.state === "yes" ? item.slot : "";
    if (r.do === "yes" && r.slot) {
      if (r.slot === had) return "yes";
      if (r.slot < soon(n) || !(await store.takePlace(r.slot, 0))) return offer(item, person, r.slot, s.taken);
      if (had) await giveBack(had, 0, n);
      return settle(item, person, r.slot, 0, "yes");
    }
    if (had) await giveBack(had, 0, n);
    if (r.do === "other") return offer({ ...item, state: "sent", was: had, news: had ? "free" : item.news }, person, r.slot, "");
    if (r.do === "no") {
      await store.saveItem({ ...item, state: "no", slot: "", was: had, news: had ? "free" : "" });
      if (had) await tell("free", { person, item: { ...item, was: had } });
      await say(person, s.bye);
      return "no";
    }
    await store.saveItem({ ...item, state: "call", slot: "", news: "call" });
    await say(person, s.call);
    await tell("call", { person, item });
    return "call";
  }

  async function lessonAnswer(item, person, r, n) {
    const s = spoken(person);
    const had = item.state === "yes" ? item.slot : "";
    const counted = item.kind === "place"; // only offered places are counted; "we miss you" books into the normal class
    if (r.slot && r.slot < n.at) {
      await say(person, s.late);
      return "late";
    }
    if (r.do === "yes") {
      if (r.slot === had && r.ref === item.ref) return "yes";
      if (counted) {
        if (await store.takePlace(r.slot, r.ref)) return settle(item, person, r.slot, r.ref, "yes");
        await store.saveItem({ ...item, state: "gone" });
        await say(person, s.gone);
        return "gone";
      }
      const lesson = (await lessons()).find((l) => l.slot === r.slot && l.ref === r.ref && !l.off && !l.full);
      return lesson ? settle(item, person, r.slot, r.ref, "yes") : offer(item, person, "", s.taken);
    }
    if (had && counted) await giveBack(had, item.ref, n);
    if (r.do === "other" && !counted) return offer({ ...item, state: "sent" }, person, r.slot, "");
    await store.saveItem({ ...item, state: "no", was: had, news: had ? "free" : "" });
    if (had) await tell("free", { person, item: { ...item, was: had } });
    await say(person, s.bye);
    return "no";
  }

  /**
   * What a customer answered. people: everybody on the list with that number
   * (a parent may be there for two children). reply: readPayload() of a
   * button, or { text }. Returns one word for what was done, "" for nothing.
   */
  async function answer(people, reply) {
    const n = clock();
    let r = reply;
    if (r.text !== undefined) {
      const heard = readAnswer(r.text);
      if (heard === "stop") return stop(people);
      const asked = await store.lastAsked(people.map((p) => p.id));
      const open = Boolean(asked && isOpen(asked, n));
      // "Thank you", or "ok" when nothing was asked: there is nothing to do.
      if (heard === "polite" || (heard === "yes" && !open)) return "";
      if (heard && open) r = { do: heard, item: asked.id, slot: asked.slot, ref: asked.ref };
      // Where the staff read the same chats themselves, only answers to a reminder are our business.
      else return shared && !open ? "" : wrote(people.find((p) => p.id === asked?.person) || people[0]);
    }
    const item = await store.item(r.item);
    const person = item && people.find((p) => p.id === item.person);
    if (!person) return "";
    if (item.kind === "visit") return visitAnswer(item, person, r, n);
    if (DUE.includes(item.kind)) return dueAnswer(item, person, r, n);
    if (item.kind === "miss" || item.kind === "place") return lessonAnswer(item, person, r, n);
    return "";
  }

  /** Is this still the question a typed "yes" or "no" answers? A visit until its time, the rest for some days. */
  function isOpen(item, n) {
    if (!START[item.kind].buttons || (shared && item.state === "yes")) return false;
    if (item.kind === "visit" && item.state !== "free" && `${item.date}T${item.time}` < n.at) return false;
    return dateOf(item.sent_at) >= plusDays(n.date, shared ? -3 : -14);
  }

  /** Something only a person can answer. We never keep the words, only that they wrote. */
  async function wrote(person) {
    await store.savePerson({ ...person, wrote: clock().at });
    if (!shared && (await store.once(`read:${person.id}`, clock().date))) await say(person, spoken(person).read);
    return "wrote";
  }

  /** STOP: off the list at once, with everything about them. Only an unreadable mark of the number stays, so nobody adds them again by mistake. */
  async function stop(people) {
    await store.drop(people, true);
    await say(people[0], spoken(people[0]).stop);
    return "stop";
  }

  /** The person with this number and this name, if they are on the list already (a family can share a number). */
  const twinOf = async (phone, name) => (phone && whoIs((await store.peopleByPhone(phone)).filter((p) => words(p.name).join(" ") === words(name).join(" ")), { name, phone: "" })) || null;

  /** A first message with a code: the customer's own yes, from their own number. */
  async function hello(phone, text) {
    const code = codeIn(text);
    const person = code && (await store.personByCode(code));
    if (!person) return "";
    const known = { ...person, phone, code: null, yes_at: clock().at, how: "code" };
    await store.forgive(phone);
    const twin = await twinOf(phone, person.name);
    if (twin) {
      // Already on the list: what was planned now goes to the one we know.
      for (const i of await store.itemsOf(person.id)) await store.saveItem({ ...i, person: twin.id });
      await store.drop([person], false);
      known.id = twin.id;
      known.promo = twin.promo;
    }
    await store.savePerson(known);
    const s = spoken(known);
    await say(known, `${fill(s.hi, facts(known, {}))} ${s.foot}`);
    return "hello";
  }

  // ---------- the staff's page ----------

  const refuse = (error) => ({ error });

  /** Checks what the staff typed and returns the reminders it means, or { error }. */
  function planned(d, n) {
    const { kind } = d;
    const from = plusDays(n.date, -1);
    const far = plusDays(n.date, 800);
    const okDate = (x) => isDate(x) && x >= from && x <= far;
    if (trade === "dentist") {
      if (!okDate(d.date) || !isTime(d.time)) return refuse("date");
      if (`${d.date}T${d.time}` <= n.at) return refuse("past");
      return { items: [{ kind: "visit", date: d.date, time: d.time }] };
    }
    if (trade === "hotel") {
      if (!okDate(d.date) || !okDate(d.until)) return refuse("date");
      if (d.until <= d.date) return refuse("order");
      return { items: ["before", "after"].map((k) => ({ kind: k, date: d.date, until_date: d.until })) };
    }
    if (trade === "garage") {
      if (!DUE.includes(kind)) return refuse("kind");
      const what = short(d.what, 40);
      if (!what) return refuse("car");
      // Tyres need no date: the next change of season is always 15 November or 15 May.
      const season = { winter: "11-15", summer: "05-15" }[kind];
      const next = season && `${Number(n.date.slice(0, 4)) + (n.date.slice(5) > season ? 1 : 0)}-${season}`;
      const date = kind === "check" ? (/^20\d\d-\d\d$/.test(d.date || "") ? monthEnd(d.date) : "") : d.date || next;
      if (!okDate(date)) return refuse("date");
      return { items: [{ kind, date, what }] };
    }
    const last = d.date || n.date;
    if (!isDate(last) || last > n.date) return refuse("date");
    return { last, items: [{ kind: "miss", date: last }] };
  }

  const fresh = (person, x, n) => {
    const item = { person: person.id, kind: x.kind, date: x.date || null, time: x.time || null, until_date: x.until_date || null, what: x.what || "", ref: x.ref || 0, state: "wait", sent_at: null, msg: "", slot: x.slot || "", was: "", news: "" };
    const at = sendAt(item, n, cal, person.id);
    return { ...item, send_at: at, state: at ? "wait" : "late" };
  };

  /** Adds one or more reminders for a person who is on the list. */
  async function plan(person, p, n) {
    if (p.last) return came(person, p.last, n);
    const mine = await store.itemsOf(person.id);
    for (const x of p.items) {
      const same = mine.find((i) => i.kind === x.kind && i.date === (x.date || null) && i.time === (x.time || null) && i.what === (x.what || "") && ["wait", "sent", "yes"].includes(i.state));
      if (same) return refuse("twice");
    }
    for (const x of p.items) {
      await store.saveItem(fresh(person, x, n));
      if (x.kind === "visit") await store.takePlace(`${x.date}T${x.time}`, 0); // no longer free, if it was on the list
    }
    // The last day we know of: old names are deleted some time after it.
    const last = p.items.map((x) => x.until_date || x.date).sort().at(-1);
    if (last > (person.last || "")) await store.savePerson({ ...person, last });
    return { person: person.id };
  }

  /** Someone was at the gym: the two weeks start again. */
  function cameChanges(person, date, n, items) {
    const last = person.last && person.last > date ? person.last : date;
    const old = items.find((i) => i.kind === "miss" && i.state === "wait");
    const item = fresh(person, { kind: "miss", date: last, ref: person.likes }, n);
    return { person: { ...person, last }, item: old ? { ...old, ...item } : item };
  }
  async function came(person, date, n) {
    const c = cameChanges(person, date, n, await store.itemsOf(person.id));
    await store.savePerson(c.person);
    await store.saveItem(c.item);
    return { person: person.id };
  }

  const actions = {
    /** A new person. how: "code" (their own message says yes), "paper" (signed) or "said" (not for dentists). */
    async add(d, n) {
      const name = short(d.name, 40);
      if (!/\p{L}/u.test(name)) return refuse("name");
      const how = ["code", "paper", ...(trade === "dentist" ? [] : ["said"])].includes(d.how) ? d.how : "";
      if (!how) return refuse("how");
      const phone = how === "code" ? null : cleanPhone(d.phone);
      if (phone === "") return refuse("phone");
      if (phone && (await store.stopped(phone))) return refuse("stopped");
      const p = planned(d.plan || {}, n);
      if (p.error) return p;
      const twin = await twinOf(phone, name);
      if (twin) return plan(twin, p, n);
      const lang = venue.languages.includes(d.lang) ? sayings(trade, d.lang).lang : venue.languages[0];
      const person = await store.savePerson({
        name, phone, lang, how, code: how === "code" ? await store.newCode() : null, yes_at: how === "code" ? null : n.at,
        agreed: sayings(trade, lang).ask, last: p.last || null, promo: null, likes: Number(d.plan?.ref) || 0, wrote: "", added_at: n.at,
      });
      const done = await plan(person, p, n);
      return { ...done, code: person.code };
    },
    async plan(d, n) {
      const person = await store.person(Number(d.person));
      if (!person) return refuse("person");
      const p = planned(d.plan || {}, n);
      return p.error ? p : plan(person, p, n);
    },
    /** Lines from the entrance program (gyms: last visits) or the diary (dentists: visits). Nobody new is ever added. */
    async paste(d, n) {
      if (trade !== "gym" && trade !== "dentist") return refuse("kind");
      const lines = String(d.text || "").split(/\r?\n/).filter((l) => l.trim()).slice(0, 500);
      const people = (await store.people()).filter((p) => p.yes_at);
      const all = await store.items();
      const latestVisit = new Map();
      const items = [];
      const unknown = [];
      for (const line of lines) {
        const x = readLine(line, n.date);
        if (!x.date) continue; // a heading, or a line without a day
        const person = whoIs(people, x);
        if (!person) { unknown.push(x.name || line.trim().slice(0, 40)); continue; }
        if (trade === "gym") {
          if (x.date <= n.date && x.date > (latestVisit.get(person)?.date || "")) latestVisit.set(person, x);
        } else if (x.time && `${x.date}T${x.time}` > n.at && !all.some((i) => i.person === person.id && i.date === x.date && i.time === x.time)) items.push(fresh(person, { kind: "visit", date: x.date, time: x.time }, n));
      }
      const changed = [...latestVisit].filter(([p, x]) => x.date > (p.last || "")).map(([p, x]) => cameChanges(p, x.date, n, all.filter((i) => i.person === p.id)));
      await store.saveMany(changed.map((c) => c.person), [...items, ...changed.map((c) => c.item)]);
      return { found: trade === "gym" ? latestVisit.size : items.length, unknown: [...new Set(unknown)].slice(0, 30), missing: new Set(unknown).size };
    },
    async came(d, n) {
      const person = trade === "gym" && (await store.person(Number(d.person)));
      return person ? came(person, n.date, n) : refuse("person");
    },
    /** A time the staff can still give away. */
    async free(d, n) {
      if (!["dentist", "garage"].includes(trade)) return refuse("kind");
      const slot = `${d.date}T${d.time}`;
      if (!isDate(d.date) || !isTime(d.time)) return refuse("date");
      if (slot <= n.at) return refuse("past");
      await store.addPlace(slot, 0, 1);
      return {};
    },
    async unfree(d) {
      await store.takePlace(String(d.slot), Number(d.ref) || 0);
      return {};
    },
    /** Gyms: n free places in a class are offered to "ask" people who said yes and got nothing from us for a week. */
    async offer(d, n) {
      const lesson = trade === "gym" && (await lessons()).find((l) => l.slot === d.slot && l.ref === Number(d.ref) && !l.off);
      if (!lesson || lesson.slot < shift(n.at, 60)) return refuse("lesson");
      const between = (x, most) => Math.min(most, Math.max(1, Math.round(Number(x)) || 1));
      const places = between(d.n, 50);
      const people = await store.toInvite(plusDays(n.date, -QUIET_DAYS), lesson.slot, lesson.ref, between(d.ask, ASK_AT_MOST));
      if (!people.length) return refuse("nobody");
      await store.setPlace(lesson.slot, lesson.ref, places);
      await store.saveMany([], people.map((p) => ({ ...fresh(p, { kind: "place", slot: lesson.slot, ref: lesson.ref, what: lesson.name.it }, n), state: "wait", send_at: n.at })));
      return { sending: people.length };
    },
    /** "Done": the staff dealt with this piece of news. */
    async seen(d) {
      const item = await store.item(Number(d.item));
      if (item) await store.saveItem({ ...item, news: "", was: "" });
      return {};
    },
    /** "Done": the staff called this person. */
    async called(d) {
      const person = await store.person(Number(d.person));
      if (person) await store.savePerson({ ...person, wrote: "" });
      return {};
    },
    async cancel(d) {
      await store.dropItem(Number(d.item));
      return {};
    },
    async remove(d) {
      const person = await store.person(Number(d.person));
      if (person) await store.drop([person], false);
      return {};
    },
  };

  /** One thing the staff did on their page. Returns { error } or what it made. */
  const act = async (what, data = {}) => (Object.hasOwn(actions, what) ? actions[what](data || {}, clock()) : refuse("what"));

  /** Everything the staff's page shows. The whole list of people is only ever searched, never sent. */
  async function view() {
    const n = clock();
    const { people, items } = await store.current(plusDays(n.date, -7));
    const [places, sent, totals] = [await store.places(), await store.counts(n.date.slice(0, 7)), await store.totals(plusDays(n.date, -QUIET_DAYS))];
    return {
      now: { date: n.date, minutes: n.minutes }, people: people.map(open), items, totals, sent,
      places: places.filter((p) => p.n > 0 && p.slot > n.at), ...(trade === "gym" ? { lessons: await lessons() } : {}),
    };
  }
  /** What the staff may see of a person: not the code, only that we still wait for their yes. */
  const open = ({ id, name, phone, lang, yes_at, how, last, promo, likes, wrote }) => ({ id, name, phone, lang, yes_at, how, last, promo, likes, wrote });
  const find = async (text) => (await store.find(short(text, 40), 30)).map(open);

  return { tick, answer, hello, act, view, find };
}
