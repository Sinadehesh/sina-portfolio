// The try-out of the cards on the example pages: a customer's phone with their
// card and, beside it, what the people who work there see. The rules are the
// ones that run on a real business's server (card.js), so a tap on one side
// shows on the other. All of it happens in this browser: nothing is sent and
// nothing is kept.

import { romeNow, plusDays, weekday } from "./when.js";
import { dayName, fill } from "./message.js";
import { cards, cleanName } from "./card.js";
import { cardWords } from "./card-text.js";
import { cardDesk } from "./card-desk-text.js";
import { cardFace } from "./card-face.js";
import { memoryCards } from "./card-memory.js";

const $ = (s) => document.querySelector(s);
const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/**
 * Made-up people. The first one's phone is on the screen.
 * gym:    name, visits on the bar before today
 * hotel:  name, stays before today
 * garage: name, car, then the jobs: kind, days ago, km, months until the next one
 */
const CAST = {
  gym: {
    it: [["Giulia Ferri", 18], ["Davide Riva", 6], ["Sara Conti", 11], ["Paolo Greco", 3], ["Anna Costa", 14], ["Marta Bianchi", 9], ["Luca Serra", 1], ["Elena Rossi", 7]],
    en: [["Grace Evans", 18], ["Tom Baker", 6], ["Emma Clarke", 11], ["Paolo Greco", 3], ["Anna Costa", 14], ["Marta Bianchi", 9], ["Luca Serra", 1], ["Elena Rossi", 7]],
  },
  hotel: {
    it: [["Anna Keller", 0], ["Claire Martin", 0], ["Marco Testa", 2], ["Emma Clarke", 1], ["Jonas Weber", 3], ["Lena Vogel", 1]],
    en: [["Emma Clarke", 0], ["Claire Martin", 0], ["Marco Testa", 2], ["Anna Keller", 1], ["Jonas Weber", 3], ["Lena Vogel", 1]],
  },
  garage: {
    it: [
      ["Marco Bianchi", "Fiat Panda bianca", ["service", 360, 48_200, 0], ["check", 45, 60_900, 22]],
      ["Sara Conti", "Toyota Yaris rossa", ["service", 3, 31_400, 12]],
      ["Paolo Greco", "Fiat Doblò grigio", ["brakes", 6, 122_300], ["service", 6, 122_300, 12]],
      ["Anna Costa", "Dacia Duster verde", ["check", 9, 88_150, 24]],
    ],
    en: [
      ["Emma Clarke", "white Fiat Panda", ["service", 360, 48_200, 0], ["check", 45, 60_900, 22]],
      ["Sara Conti", "red Toyota Yaris", ["service", 3, 31_400, 12]],
      ["Paolo Greco", "grey Fiat Doblò", ["brakes", 6, 122_300], ["service", 6, 122_300, 12]],
      ["Anna Costa", "green Dacia Duster", ["check", 9, 88_150, 24]],
    ],
  },
};
/** Guests who come for the first time while the example goes on. */
const NEW_GUESTS = ["Tom Baker", "Ioana Popescu"];

export async function tryOut(cfg, t, { changed, say }) {
  const { trade, lang } = cfg;
  const { goal, gift } = cfg.card;
  const w = cardDesk(lang, trade).demo;
  const cast = CAST[trade][lang];
  const store = memoryCards();
  let clock = {};
  const at = (date) => (clock = { date, minutes: 600 });
  const rules = cards({ trade, goal, store, now: () => clock });
  const came = async (code) => rules.came(await store.card(code));

  // ---------- what happened before today ----------

  // The example starts on a weekday, and the day after is one too.
  let start = romeNow().date;
  while (weekday(start) > 3) start = plusDays(start, 1);
  const month = (n) => {
    const [y, m] = start.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
  };
  const codes = [];
  for (const [i, [name, before, ...jobs]] of cast.entries()) {
    if (trade === "garage") {
      let book = { name };
      for (const [kind, ago, km, next] of jobs) {
        at(plusDays(start, -ago));
        book = await rules.act("card-job", { ...book, kind, km, car: before, note: kind === "service" ? w.note : "", next: next === undefined ? "" : month(next) });
      }
      codes.push(book.code);
    } else {
      const { code } = await store.make(name, start);
      codes.push(code);
      for (let k = before; k > 0; k--) {
        at(plusDays(start, trade === "gym" ? -2 * k - (i % 2) : -150 * k - 9 * i));
        if ((await came(code)).card.ready) await rules.act("card-given", { code });
      }
    }
    await store.hold(codes[i]);
  }
  at(start);
  // Some of the others are here already. In the hotel the first guest has just arrived too.
  const others = codes.slice(1);
  for (const code of { gym: [others[3], others[0], others[1]], hotel: [others[0], codes[0]], garage: [] }[trade]) await came(code);
  let holding = codes[0]; // whose phone is on the screen

  // ---------- the phone ----------

  $("#phone").innerHTML = `<div class="s-day"><p id="s-now"></p><button type="button" class="btn small" id="s-next"></button></div>
<div class="s-tel s-card"><div id="s-card"></div></div>
<a class="btn small line s-look" href="#desk" hidden>${esc(w.look)}</a><button type="button" class="d-link" id="s-again">${esc(w.again)}</button>`;
  const face = cardFace($("#s-card"), {
    trade, goal, art: $("#art"), w: cardWords(trade, lang), gift: gift[lang] || gift.it, name: cfg.name,
    on: {
      ask: () => say(t.demo.qr),
      async name(text) {
        const name = cleanName(text);
        if (!name) return "name";
        holding = (await store.make(name, clock.date)).code;
        await store.hold(holding);
        await after((await came(holding)).done);
        return "";
      },
      async drop() {
        await store.drop(holding);
        await after();
      },
    },
  });

  /** Has the customer been here today? Then the next tap is another day. */
  let here = trade !== "gym";
  async function draw(done) {
    const card = await store.card(holding);
    if (card) {
      const now = await rules.face(card);
      if (trade !== "garage") here = now.here;
      face.show(now, done);
    } else if (face.card) {
      here = trade === "garage";
      face.empty("gone");
    }
    const who = card ? `<b>${esc(fill(t.demo.phone, { name: card.name.split(" ")[0] }))}.</b> ` : "";
    $("#s-now").innerHTML = `${who}<span>${esc(fill(w.now, { day: dayName(clock.date, t.locale) }))}</span>`;
    $("#s-next").textContent = trade === "garage" || !here ? w.scan[0] : trade === "hotel" && card.n > 1 ? w.scan[2] : w.scan[1];
  }
  /** Something happened on the phone: both sides show it. */
  async function after(done) {
    $(".s-look").hidden = false;
    await changed();
    await draw(done);
  }

  /** So many days later; nobody trains, arrives or repairs a car on a Sunday here. */
  function later(days) {
    at(plusDays(clock.date, days));
    while (weekday(clock.date) === 6) at(plusDays(clock.date, 1));
  }
  let turn = 0;
  async function next() {
    if (trade === "garage") return later(182), after();
    if (here && trade === "gym") {
      later(1);
      for (let k = 0; k < 3; k++) await came(others[turn++ % others.length]);
    } else if (here) {
      later((await store.card(holding)).n > 1 ? 365 : 182);
      const guest = NEW_GUESTS[turn++];
      if (guest) await came((await store.make(guest, clock.date)).code);
    }
    if (!(await store.card(holding))) return face.form(); // deleted: this phone starts again
    return after((await came(holding)).done);
  }
  $("#s-next").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    if (b.disabled) return;
    b.disabled = true;
    await next();
    b.disabled = false;
    b.focus({ preventScroll: true });
  });
  $("#s-again").addEventListener("click", () => location.reload());
  await draw();

  // ---------- what the staff's page asks for ----------

  let v = 0;
  return {
    async view() {
      const now = await rules.view();
      if (trade === "garage") now.last.sort((a, b) => (b.code === holding) - (a.code === holding));
      return { v: ++v, now: clock, cards: now };
    },
    find: (text) => rules.find(text),
    async act(what, data) {
      if (what === "card-door") return { link: "", qr: cfg.demo.qr };
      const done = await rules.act(what, data);
      if (what === "card-job" && !done.error) {
        holding = done.code; // the phone shows the book that was written in
        await store.hold(holding);
      }
      await draw();
      return done;
    },
  };
}
