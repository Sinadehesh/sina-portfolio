// The rules of the card on the customer's phone:
//
//   gym     each day someone comes puts a plate on the bar; a full bar is the
//           reward the gym chose, and then it starts again from an empty one
//   hotel   the first stay gives the card, every stay after that the perk for
//           guests who come back
//   garage  a service book: the work done on each car, and what comes next
//
// The same rules run on the business's server (cards/src/index.js) and in the
// example (card-try.js). They don't know where the cards are kept: that is
// handed in as "store" (cards/src/store.js, or card-memory.js in the example).
//
// The reward must be more of what they already pay for, or a discount on it:
// anything else (a T-shirt, a towel) is a prize promotion with written rules
// and a deposit (DPR 430/2001). See docs/phone-cards.md.

import { plusDays } from "./when.js";

/** What the card's page is called. Dentists have none: no loyalty offers for health care (L. 145/2018, art. 1, c. 525). */
export const PLACE = { gym: "tessera", hotel: "tessera", garage: "libretto" };
export const GOALS = [4, 30]; // visits to a reward: at least, at most
const NEW_STAY = 5; // days between two scans that make it another stay, not the same one
const SHOW_READY = { gym: 0, hotel: 13 }; // days the staff still see a reward that is waiting: today only, or two weeks

/** The work in a garage's book, and after how many months it usually comes round again. */
export const JOBS = ["check", "service", "tyres", "brakes", "battery", "other"];
export const AGAIN = { check: 24, service: 12 };

// ---------- small helpers ----------

/** One line of text without hidden characters, at most n letters. */
export const oneLine = (x, n) => [...String(x ?? "").replace(/[\p{C}\p{Z}]+/gu, " ").trim()].slice(0, n).join("").trim();
/** "2027-01" and 12 -> "2028-01" */
export function plusMonths(month, n) {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
}
const DATE = /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const realDay = (d) => DATE.test(d) && plusDays(d, 0) === d;

/** The name as we keep it, or "" when it isn't one. */
export const cleanName = (x) => {
  const name = oneLine(x, 40);
  return /\p{L}.*\p{L}/u.test(name) ? name : "";
};

/**
 * A garage's entries, newest first, as a book: one part per car.
 * next: what is still to come, soonest first. Only the newest job of a kind
 * says when that kind comes round again.
 */
export function bookOf(entries) {
  const cars = new Map();
  for (const e of entries) {
    const key = e.car.toLowerCase();
    if (!cars.has(key)) cars.set(key, { car: e.car, jobs: [], next: [] });
    const c = cars.get(key);
    if (e.next && !c.jobs.some((j) => j.kind === e.kind)) c.next.push({ kind: e.kind, month: e.next, from: e.date });
    c.jobs.push({ id: e.id, date: e.date, kind: e.kind, km: e.km ?? null, note: e.note });
  }
  for (const c of cars.values()) c.next.sort((a, b) => a.month.localeCompare(b.month));
  return [...cars.values()];
}

/** How much of the time to the next job has passed: 0 = just done, 1 = it is due. */
export function wayThere({ from, month }, today) {
  const day = (d) => Date.parse(`${d}T12:00:00Z`);
  const [a, b] = [day(from), day(`${month}-15`)];
  return b <= a ? 1 : Math.min(1, Math.max(0, (day(today) - a) / (b - a)));
}

// ---------- the rules ----------

/**
 * goal: visits to a gym's reward. now: () => ({ date: "2027-01-14", minutes }).
 * A card: { code, name, n, ready, added, last, phone }
 *   n      visits on the bar now, or stays so far
 *   ready  rewards waiting to be given
 *   phone  false while no phone has opened it yet
 */
export function cards({ trade, goal = 0, store, now }) {
  const today = () => now().date;

  /** What a visit today changes, and what the phone says about it (done). */
  function step(card) {
    if (trade === "gym") return card.n + 1 >= goal ? { n: 0, won: 1, done: "won" } : { n: card.n + 1, won: 0, done: "new" };
    if (!card.n) return { n: 1, won: 0, done: "new" }; // the first stay
    if (card.last > plusDays(today(), -NEW_STAY)) return { n: card.n, won: 0, done: "stay" }; // still the same stay
    return { n: card.n + 1, won: card.ready ? 0 : 1, done: "won" }; // back again; a perk that nobody gave last time doesn't become two
  }

  /** The customer is here. Counts once a day, however often the code is scanned. done: new, again, stay (nothing to count) or won. */
  async function came(card) {
    const { n, won, done } = step(card);
    if (!(await store.enter({ code: card.code, date: today(), kind: "visit", won, was: card.n, was_last: card.last }))) return { card: await store.card(card.code), done: "again" };
    return { card: await store.set(card.code, { n, ready: won, last: today() }), done };
  }

  /** Everything about one card, for its phone. */
  async function face({ code, name, n, ready }) {
    const entries = await store.entries([code]);
    if (trade === "garage") return { code, name, today: today(), cars: bookOf(entries) };
    const days = entries.filter((e) => e.kind === "visit").map((e) => e.date);
    return { code, name, today: today(), n, ready, here: days.includes(today()), days: days.slice(0, 6) };
  }

  /** The staff's own list: a card with only what they need. */
  const short = ({ code, name, n, ready, last, phone }) => ({ code, name, n, ready, last, phone: Boolean(phone) });

  async function withBooks(list) {
    const entries = list.length ? await store.entries(list.map((c) => c.code)) : [];
    return list.map((c) => ({ ...short(c), cars: bookOf(entries.filter((e) => e.code === c.code)) }));
  }

  async function view() {
    const total = await store.total();
    if (trade === "garage") return { total, last: await withBooks(await store.latest(8)) };
    const day = await store.day(today());
    return { total, day, ready: (await store.ready(plusDays(today(), -SHOW_READY[trade]))).map(short) };
  }

  /** Cards with this name (or this code), for the staff. */
  async function find(text) {
    const list = await store.find(oneLine(text, 40), 12);
    if (trade === "garage") return withBooks(list);
    const here = new Set((await store.day(today())).filter((e) => e.kind === "visit").map((e) => e.code));
    return list.map((c) => ({ ...short(c), here: here.has(c.code) }));
  }

  /** A job as the staff wrote it, checked: { job } or { error: which field }. */
  function readJob(ask) {
    const km = String(ask.km ?? "").replace(/[\s.,']/g, "");
    const job = { kind: ask.kind, date: ask.date || today(), car: oneLine(ask.car, 40), km: km ? Number(km) : null, note: oneLine(ask.note, 120), next: ask.next || "" };
    if (!job.car) return { error: "car" };
    if (!JOBS.includes(job.kind)) return { error: "kind" };
    if (job.kind === "other" && !job.note) return { error: "note" };
    if (!realDay(job.date) || job.date > today() || job.date < plusDays(today(), -3650)) return { error: "date" };
    if (job.km !== null && !(Number.isInteger(job.km) && job.km >= 0 && job.km < 2_000_000)) return { error: "km" };
    if (job.kind === "other") job.next = "";
    if (job.next && !(DATE.test(`${job.next}-01`) && job.next > job.date.slice(0, 7) && job.next <= plusMonths(today().slice(0, 7), 60))) return { error: "next" };
    return { job };
  }

  // ---------- what the staff do ----------

  const DO = {
    /** "They are here today", said by the staff: for a phone that was left at home. */
    async "card-came"(card) {
      return { name: card.name, done: (await came(card)).done };
    },

    /** The staff gave the reward. */
    async "card-given"(card) {
      const after = await store.set(card.code, { ready: -1 });
      if (!after) return { error: "none" }; // a colleague was faster
      await store.enter({ code: card.code, date: today(), kind: "gift", was: after.n });
      return { name: card.name };
    },

    async "card-drop"(card) {
      await store.drop(card.code);
      return { name: card.name };
    },
  };

  /** Takes back what was counted or given by mistake today; in a garage's book any line can go. */
  async function undo(id) {
    const e = await store.entry(Number(id));
    const card = e && (await store.card(e.code));
    if (!card || (trade !== "garage" && e.date !== today())) return { error: "late" };
    const ready = e.kind === "gift" ? 1 : -(e.won || 0);
    if (card.ready + ready < 0) return { error: "given" }; // the reward this visit won was given already: that has to be taken back first
    if (!(await store.take(e.id))) return { error: "late" };
    if (trade !== "garage") await store.set(card.code, e.kind === "gift" ? { ready } : { n: e.was, ready, last: e.was_last });
    return { name: card.name };
  }

  /** A garage writes a job into a book. No book for this customer yet: this makes it. */
  async function job(ask) {
    const { error, job } = readJob(ask);
    const old = ask.code && (await store.card(ask.code));
    const name = old ? old.name : cleanName(ask.name);
    if (ask.code && !old) return { error: "gone" };
    if (!name || error) return { error: name ? error : "name" };
    const card = old || (await store.make(name, today()));
    await store.enter({ code: card.code, ...job });
    await store.set(card.code, { last: today() });
    return { code: card.code, name, fresh: !old };
  }

  /** A tap on the staff's page. Returns null for anything that isn't about cards. */
  async function act(what, ask) {
    if (what === "card-undo") return undo(ask.id);
    if (what === "card-job") return trade === "garage" ? job(ask) : null;
    if (!Object.hasOwn(DO, what) || (trade === "garage" && what !== "card-drop")) return null;
    const card = await store.card(String(ask.code || ""));
    return card ? DO[what](card) : { error: "gone" };
  }

  return { came, face, view, find, act };
}
