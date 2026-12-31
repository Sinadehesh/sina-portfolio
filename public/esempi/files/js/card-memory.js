// Keeps cards in the browser's own memory, for the example page and the tests.
// A real business uses cards/src/store.js, which has the same functions and
// keeps everything in the business's own database.

const LETTERS = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
const copy = (x) => (x ? { ...x } : null);

export function memoryCards() {
  const cards = new Map();
  const entries = new Map();
  let id = 0;
  const all = (map) => [...map.values()].map(copy);
  /** Newest first: by day, and on the same day the one written last. */
  const newest = (day) => (a, b) => b[day].localeCompare(a[day]) || b.id - a.id;
  const latest = () => all(cards).sort(newest("last"));

  return {
    card: async (code) => copy(cards.get(code)),
    async make(name, date) {
      const code = Array.from({ length: 8 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join("");
      cards.set(code, { id: ++id, code, name, n: 0, ready: 0, added: date, last: date, phone: 0 });
      return copy(cards.get(code));
    },
    async drop(code) {
      cards.delete(code);
      for (const e of all(entries)) if (e.code === code) entries.delete(e.id);
    },
    async set(code, { n = null, ready = 0, last = null }) {
      const c = cards.get(code);
      if (!c || c.ready + ready < 0) return null;
      Object.assign(c, { n: n ?? c.n, ready: c.ready + ready, last: last ?? c.last });
      return copy(c);
    },
    async enter(e) {
      if (e.kind === "visit" && all(entries).some((x) => x.kind === "visit" && x.code === e.code && x.date === e.date)) return null;
      entries.set(++id, { won: 0, was: 0, was_last: "", car: "", km: null, note: "", next: "", ...e, id });
      return { id };
    },
    entry: async (i) => copy(entries.get(i)),
    take: async (i) => (entries.delete(i) ? { id: i } : null),
    entries: async (codes) => all(entries).filter((e) => codes.includes(e.code)).sort(newest("date")),
    total: async () => cards.size,
    latest: async (max) => latest().slice(0, max),
    day: async (date) =>
      all(entries).filter((e) => e.date === date && cards.has(e.code)).sort((a, b) => b.id - a.id).map(({ id: i, code, kind, won }) => {
        const { name, n, ready } = cards.get(code);
        return { id: i, code, kind, won, name, n, ready };
      }),
    ready: async (since) => latest().filter((c) => c.ready > 0 && c.last >= since).slice(0, 30),
    async find(text, max) {
      const t = text.toLowerCase();
      const code = text.toUpperCase().replace(/[^A-Z0-9]/g, "");
      const list = t ? all(cards).filter((c) => c.name.toLowerCase().includes(t) || c.code === code).sort((a, b) => a.name.localeCompare(b.name) || a.id - b.id) : latest();
      return list.slice(0, max);
    },
    /** The example has no keys: this phone holds the card from now on. */
    async hold(code) {
      if (cards.has(code)) cards.get(code).phone = 1;
    },
  };
}
