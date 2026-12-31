// Keeps people and reminders in the browser's own memory, for the example
// page and the tests. A real business uses remind/src/store.js, which has the
// same functions and keeps everything in the business's own database.

const copy = (x) => (x ? { ...x } : null);
const LETTERS = "ABCDEFGHJKMNPQRSTVWXYZ23456789";

export function memoryStore() {
  const people = new Map();
  const items = new Map();
  const places = new Map(); // "2027-01-14T10:00|0" -> how many are left
  const stopped = new Set();
  const counts = {};
  const seen = new Set();
  let id = 0;
  const all = (map) => [...map.values()].map(copy);
  const put = (map, x) => {
    const row = { ...x, id: x.id || ++id };
    map.set(row.id, row);
    return copy(row);
  };
  const key = (slot, ref) => `${slot}|${ref}`;

  const store = {
    person: async (i) => copy(people.get(i)),
    people: async () => all(people),
    find: async (text, max) => {
      const t = text.toLowerCase();
      const digits = text.replace(/\D/g, "");
      const list = t ? all(people).filter((p) => p.name.toLowerCase().includes(t) || (digits.length > 3 && p.phone?.includes(digits))).sort((a, b) => a.name.localeCompare(b.name)) : all(people).reverse();
      return list.slice(0, max);
    },
    current: async (since) => {
      const now = all(items).filter((i) => i.news || i.state === "wait" || i.sent_at >= since || (i.until_date || i.date) >= since);
      return { items: now, people: all(people).filter((p) => p.wrote || !p.yes_at || now.some((i) => i.person === p.id)) };
    },
    totals: async (rested) => ({ people: people.size, free: all(people).filter((p) => p.yes_at && (p.promo || "") <= rested).length }),
    toInvite: async (rested, slot, ref, max) =>
      all(people)
        .filter((p) => p.yes_at && (p.promo || "") <= rested && !all(items).some((i) => i.person === p.id && i.slot === slot && i.ref === ref && ["wait", "sent", "yes"].includes(i.state)))
        .sort((a, b) => (b.likes === ref) - (a.likes === ref) || (a.promo || "").localeCompare(b.promo || "") || (b.last || "").localeCompare(a.last || "") || a.id - b.id)
        .slice(0, max),
    peopleByPhone: async (phone) => all(people).filter((p) => p.phone === phone),
    personByCode: async (code) => all(people).find((p) => p.code === code) || null,
    savePerson: async (p) => put(people, p),
    newCode: async () => Array.from({ length: 8 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join(""),
    stopped: async (phone) => stopped.has(phone),
    forgive: async (phone) => void stopped.delete(phone),
    drop: async (list, forGood) => {
      for (const p of list) {
        people.delete(p.id);
        for (const i of all(items)) if (i.person === p.id) items.delete(i.id);
        if (forGood && p.phone) stopped.add(p.phone);
      }
    },
    item: async (i) => copy(items.get(i)),
    items: async () => all(items),
    itemsOf: async (person) => all(items).filter((i) => i.person === person),
    saveItem: async (i) => put(items, i),
    dropItem: async (i) => void items.delete(i),
    saveMany: async (p, i) => {
      for (const x of p) put(people, x);
      for (const x of i) put(items, x);
    },
    due: async (at, max) =>
      all(items)
        .filter((i) => i.state === "wait" && i.send_at && i.send_at <= at && people.get(i.person)?.yes_at)
        .sort((a, b) => a.send_at.localeCompare(b.send_at) || a.id - b.id)
        .slice(0, max),
    claim: async (i, at) => {
      const x = items.get(i);
      if (x?.state !== "wait") return false;
      Object.assign(x, { state: "sent", sent_at: at });
      return true;
    },
    lastAsked: async (ids) =>
      all(items)
        .filter((i) => ids.includes(i.person) && ["sent", "free", "yes"].includes(i.state) && i.sent_at && !["before", "after"].includes(i.kind))
        .sort((a, b) => b.sent_at.localeCompare(a.sent_at) || b.id - a.id)[0] || null,
    places: async () => [...places].map(([k, n]) => ({ slot: k.split("|")[0], ref: Number(k.split("|")[1]), n })).sort((a, b) => a.slot.localeCompare(b.slot)),
    addPlace: async (slot, ref, n) => void places.set(key(slot, ref), (places.get(key(slot, ref)) || 0) + n),
    setPlace: async (slot, ref, n) => void places.set(key(slot, ref), n),
    takePlace: async (slot, ref) => {
      const left = places.get(key(slot, ref)) || 0;
      if (left > 0) places.set(key(slot, ref), left - 1);
      return left > 0;
    },
    count: async (month, paid) => void ((counts[month] ||= {})[paid] = (counts[month][paid] || 0) + 1),
    counts: async (month) => ({ ...counts[month] }),
    once: async (what, day) => !seen.has(`${what}|${day}`) && Boolean(seen.add(`${what}|${day}`)),
  };
  return store;
}
