// The try-out on the example pages: the customers' phones, drawn beside the
// staff's page. The rules are the ones that run on a real business's server
// (remind.js), so every message and answer is what a customer would get.
// All of it happens in this browser: nothing is sent and nothing is kept.

import { romeNow, plusDays, weekday, rowsOn, weekOf } from "./when.js";
import { dayName, fill } from "./message.js";
import { reminders, readPayload, askText } from "./remind.js";
import { sayings } from "./remind-text.js";
import { memoryStore } from "./remind-memory.js";

const $ = (s) => document.querySelector(s);
const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const MORNING = 10 * 60 + 5;
const PHONES = 4; // whose phone you can hold; the others are only on the staff's list

/** Made-up people: name, language, then what each trade needs to know. The first four have a phone to try. */
const CAST = {
  dentist: {
    it: [["Marta Bianchi", "it", 1, "10:30"], ["Paolo Greco", "it", 1, "12:15"], ["Ioana Popescu", "ro", 1, "11:15"], ["Youssef Amrani", "ar", 1, "9:45"], ["Giulia Ferri", "it", 1, "9:00", "yes"], ["Luca Serra", "it", 1, "11:45", "yes"], ["Anna Costa", "it", 2, "9:30"], ["Davide Riva", "it", 2, "11:00"]],
    en: [["Emma Clarke", "en", 1, "10:30"], ["Tom Baker", "en", 1, "12:15"], ["Ioana Popescu", "ro", 1, "11:15"], ["Youssef Amrani", "ar", 1, "9:45"], ["Giulia Ferri", "it", 1, "9:00", "yes"], ["Luca Serra", "it", 1, "11:45", "yes"], ["Anna Costa", "it", 2, "9:30"], ["Davide Riva", "it", 2, "11:00"]],
  },
  garage: {
    it: [["Luca Neri", "it", "check", "Fiat Panda bianca"], ["Sara Conti", "it", "service", "Toyota Yaris rossa"], ["Emma Clarke", "en", "service", "blue Ford Fiesta"], ["Paolo Greco", "it", "service", "Fiat Doblò"], ["Anna Costa", "it", "winter", "Dacia Duster verde"], ["Davide Riva", "it", "check", "VW Golf nera", 3]],
    en: [["Emma Clarke", "en", "check", "white Fiat Panda"], ["Tom Baker", "en", "service", "red Toyota Yaris"], ["Luca Neri", "it", "service", "Ford Fiesta"], ["Sara Conti", "it", "service", "Fiat Doblò"], ["Anna Costa", "it", "winter", "Dacia Duster"], ["Davide Riva", "it", "check", "VW Golf", 3]],
  },
  hotel: {
    it: [["Marco Testa", "it", 2, 5], ["Claire Martin", "fr", 2, 4], ["Jonas Weber", "de", -4, -1], ["Emma Clarke", "en", -3, -1], ["Anna Costa", "it", 3, 6], ["Lena Vogel", "de", 6, 9]],
    en: [["Emma Clarke", "en", 2, 5], ["Claire Martin", "fr", 2, 4], ["Tom Baker", "en", -3, -1], ["Jonas Weber", "de", -4, -1], ["Anna Costa", "it", 3, 6], ["Lena Vogel", "de", 6, 9]],
  },
  gym: {
    it: [["Sara Conti", "it", 16, 2], ["Davide Riva", "it", 17, 6], ["Anna Costa", "it", 18, 3], ["Giulia Ferri", "it", 1, 0], ["Paolo Greco", "it", 12, 4], ["Marta Bianchi", "it", 11, 5]],
    en: [["Emma Clarke", "en", 16, 2], ["Tom Baker", "en", 17, 6], ["Anna Costa", "it", 18, 3], ["Grace Evans", "en", 1, 0], ["Paolo Greco", "it", 12, 4], ["Marta Bianchi", "it", 11, 5]],
  },
};
/** More members who said yes, so a gym's list is as long as a real one. */
const FIRST = ["Elena", "Matteo", "Chiara", "Simone", "Laura", "Andrea", "Irene", "Fabio"];
const LAST = ["Rossi", "Gallo", "Fontana", "Marino", "Lombardi"];

export async function tryOut(cfg, t, { changed, say }) {
  const { trade, demo } = cfg;
  const cal = { hours: demo.hours, special: demo.special };
  const store = memoryStore();
  const chats = new Map(); // person -> what is on their phone
  /** The next day on which messages go out: open, and not a Sunday. */
  const workday = (date) => {
    while (weekday(date) === 6 || !rowsOn(date, cal.hours, cal.special).length) date = plusDays(date, 1);
    return date;
  };
  const start = workday(romeNow().date);
  const second = workday(plusDays(start, 1));
  const third = workday(plusDays(second, 1));
  /** Garages: the month the first inspection runs out. The next one, when this month ends before the first free place. */
  const runsOut = third.slice(0, 7);
  let clock = { date: plusDays(start, -6), minutes: 600 };
  let holding = 0; // whose phone is on the screen
  let looked = true; // has the staff's page changed since the visitor last touched the phone?

  const chatOf = (person) => {
    if (!chats.has(person.id)) chats.set(person.id, { id: person.id, name: person.name, phone: person.phone, list: [], fresh: false, phoneOn: false });
    return chats.get(person.id);
  };
  let sent = 0;
  const desk = reminders({
    trade, cal, store, venue: demo.venue, now: () => clock,
    async send(person, m) {
      const chat = chatOf(person);
      chat.list.push({ from: "them", text: m.text, foot: m.foot, buttons: m.buttons, links: m.links });
      chat.fresh = person.id !== holding;
      return `example-${++sent}`;
    },
    lessons: async () => weekOf(demo.slots, [], clock.date, cal.special).flatMap((d) => d.lessons.map((l) => ({ slot: `${d.date}T${l.starts}`, ref: l.page, name: demo.names[l.page], off: l.off, full: l.full }))),
  });

  // ---------- the example's own story ----------

  const plans = {
    dentist: ([, , n, time]) => ({ date: n === 1 ? second : third, time: time.padStart(5, "0") }),
    garage: ([, , kind, what, months = 0]) => {
      const [y, m] = runsOut.split("-").map(Number);
      const month = new Date(Date.UTC(y, m - 1 + months, 1)).toISOString().slice(0, 7);
      return { kind, what, date: { check: month, service: plusDays(start, 14) }[kind] };
    },
    hotel: ([, , from, until]) => ({ date: plusDays(start, from), until: plusDays(start, until) }),
    gym: ([, , away, ref]) => ({ date: plusDays(start, -Math.max(away, 6)), ref }),
  };
  let n = 0;
  const join = async (x) => (await desk.act("add", { name: x[0], phone: `+39 300 000 ${String(++n).padStart(4, "0")}`, how: "paper", lang: x[1], plan: plans[trade](x) })).person;
  const early = [];
  for (const [k, x] of CAST[trade][cfg.lang].entries()) {
    const id = await join(x);
    if (x[4] === "yes") early.push(id);
    if (k < PHONES) chatOf(await store.person(id)).phoneOn = true;
  }
  if (trade === "gym") for (let k = 0; k < 30; k++) await join([`${FIRST[k % 8]} ${LAST[k % 5]}`, "it", 6 + (k % 5), 1 + (k % 6)]);

  clock = { date: start, minutes: MORNING };
  if (trade === "gym") await desk.act("came", { person: [...chats.keys()][3] }); // the fourth one trains all the time
  if (trade === "dentist" || trade === "garage") {
    const free = trade === "dentist" ? [[second, "12:45"], [third, "10:00"], [third, "11:45"]] : [[third, "09:00"], [third, "11:00"], [plusDays(third, 7), "10:00"]];
    for (const [date, time] of free) await desk.act("free", { date: workday(date), time });
  }
  // What a real timer sent at ten o'clock. The month's inspections went out at its start; here they arrive today.
  for (const i of await store.items()) if (i.kind === "check" && i.state === "wait" && i.date.slice(0, 7) === runsOut) await store.saveItem({ ...i, send_at: `${start}T10:00` });
  await desk.tick(99);
  for (const id of early) await press(chats.get(id), chats.get(id).list.at(-1), 0);
  holding = [...chats.keys()][0];
  chats.get(holding).fresh = false;

  // ---------- the phone ----------

  async function press(chat, message, k) {
    const b = message.buttons[k];
    message.used = k;
    chat.list.push({ from: "me", text: b.text });
    await desk.answer(await store.peopleByPhone(chat.phone), readPayload(b.payload));
  }

  async function write(chat, text) {
    chat.list.push({ from: "me", text });
    await desk.answer(await store.peopleByPhone(chat.phone), { text });
    if (!(await store.person(chat.id))) chat.gone = true;
  }

  const bubble = (m, k) => `<div class="s-bub ${m.from}${m.seen ? "" : " new"}" dir="auto"><p>${esc(m.text)}</p>${m.foot ? `<small>${esc(m.foot)}</small>` : ""}${
    (m.buttons || []).map((b, j) => `<button type="button" data-m="${k}" data-b="${j}"${m.used === undefined ? "" : ` disabled${m.used === j ? ' class="used"' : ""}`}>${esc(b.text)}</button>`).join("")}${(m.links || []).map((l) => `<button type="button" data-link>${esc(l.text)}</button>`).join("")}</div>`;

  const next = () => workday(plusDays(clock.date, 1));
  const phone = $("#phone");
  function draw() {
    const chat = chats.get(holding);
    const to = next();
    const on = [...chats.values()].filter((c) => c.phoneOn);
    const keep = phone.contains(document.activeElement) && document.activeElement.id;
    phone.innerHTML = `<div class="chips" role="group" aria-label="${esc(t.demo.who)}">${on.map((c) => `<button type="button" class="chip" data-hold="${c.id}" aria-pressed="${c.id === holding}">${esc(c.name.split(" ")[0])}${c.fresh ? ` <i class="s-dot" role="img" aria-label="${esc(t.demo.fresh)}"></i>` : ""}</button>`).join("")}</div>
<div class="s-tel"><p class="s-who"><img src="${esc(cfg.files)}/icon-${trade}.svg" alt="" width="36" height="36"><b>${esc(cfg.name)}</b><span>${esc(fill(t.demo.phone, { name: chat.name.split(" ")[0] }))}</span></p>
<div class="s-chat" id="s-chat" tabindex="0" role="log">${chat.list.map(bubble).join("") || `<p class="s-none">${esc(t.demo.empty)}</p>`}</div>
${chat.gone ? `<p class="s-gone">${esc(t.demo.stopped)}</p>` : `<form id="s-form"><input id="s-text" aria-label="${esc(t.demo.write)}" placeholder="${esc(t.demo.write)}" maxlength="200" autocomplete="off"><button class="btn small">${esc(t.demo.send)}</button></form>`}</div>
${looked ? "" : `<a class="btn small line s-look" href="#desk">${esc(t.demo.look)}</a>`}
<div class="s-day"><p>${esc(fill(t.demo.now, { day: dayName(clock.date, t.locale) }))}</p><button type="button" class="btn small" id="s-next">${esc(fill(t.demo.next, { day: to === plusDays(clock.date, 1) ? t.tomorrow : dayName(to, t.locale) }))}</button><button type="button" class="d-link" id="s-again">${esc(t.demo.again)}</button></div>`;
    for (const m of chat.list) m.seen = true;
    // The end of the conversation; a long message is shown from its first line.
    const box = $("#s-chat");
    box.scrollTop = box.scrollHeight;
    const last = box.lastElementChild;
    if (last.offsetHeight > box.clientHeight) box.scrollTop += last.getBoundingClientRect().top - box.getBoundingClientRect().top - 14;
    if (keep) $(`#${keep}`)?.focus({ preventScroll: true });
  }
  /** Something happened on a phone: both sides show it. */
  async function after() {
    looked = false;
    await changed();
    draw();
  }

  phone.addEventListener("click", async (e) => {
    const b = e.target.closest("button, a");
    if (!b) return;
    const chat = chats.get(holding);
    if (b.dataset.hold) {
      holding = Number(b.dataset.hold);
      chats.get(holding).fresh = false;
      draw();
    } else if (b.dataset.m) {
      await press(chat, chat.list[b.dataset.m], Number(b.dataset.b));
      await after();
      $("#s-chat").focus({ preventScroll: true });
    } else if ("link" in b.dataset) say(t.demo.links);
    else if (b.id === "s-next") {
      clock = { date: next(), minutes: MORNING };
      await desk.tick(99);
      // The phone in your hand has nothing new: pick up one that has.
      const other = [...chats.values()].find((c) => c.phoneOn && c.fresh);
      if (other && !chat.list.some((m) => !m.seen)) {
        holding = other.id;
        other.fresh = false;
      }
      await after();
    } else if (b.id === "s-again") location.reload();
  });
  phone.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = $("#s-text").value.trim();
    if (!text) return;
    $("#s-text").value = "";
    await write(chats.get(holding), text);
    await after();
  });
  // A made-up number is never called.
  document.addEventListener("click", (e) => {
    if (!e.target.closest('a[href^="tel:"]')) return;
    e.preventDefault();
    say(t.demo.call);
  });
  draw();

  // ---------- what the staff's page asks for ----------

  return {
    view: () => desk.view(),
    find: (text) => desk.find(text),
    async act(what, data) {
      if (what === "qr") {
        const p = await store.person(data.person);
        return { name: p.name, link: "", qr: demo.qr, words: sayings(trade, p.lang).ask };
      }
      if (what === "scan") {
        // The customer's camera opened WhatsApp and they pressed send.
        const p = await store.person(data.person);
        const mobile = `39300100${String(p.id).padStart(4, "0")}`;
        const text = askText(trade, p.lang, p.code);
        const chat = chatOf({ ...p, phone: mobile });
        Object.assign(chat, { phoneOn: true });
        chat.list.push({ from: "me", text });
        holding = p.id;
        await desk.hello(mobile, text);
        await desk.tick(99);
        await after();
        return {};
      }
      const done = await desk.act(what, data);
      if (!done.error) {
        await desk.tick(99);
        draw();
      }
      return { ...done, waiting: Boolean(done.code) };
    },
  };
}
