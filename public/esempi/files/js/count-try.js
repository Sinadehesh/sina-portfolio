// The try-out of the monthly count on the example pages: the example website
// on a phone and, beside it, the count its owner sees. A tap on WhatsApp, the
// phone number or the directions on that phone goes up on the count at once.
// The numbers it starts with are made up. Nothing is sent and nothing is kept.

import { romeNow, plusDays } from "./when.js";
import { fill } from "./message.js";
import { COUNT, TAPS, countView, countNote, monthsTo, monthName, sumOf } from "./count.js";

const $ = (s, el = document) => el.querySelector(s);
const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** A made-up month for each trade, and how the months before differ from it. */
const MONTH = { dentist: { chat: 17, call: 13, route: 11 }, garage: { chat: 15, call: 16, route: 9 }, hotel: { chat: 21, call: 7, mail: 9, route: 13 }, gym: { chat: 24, call: 5, route: 10 } };
const BEFORE = [0.9, 1.15, 0.8, 1.05, 0.95];

export async function tryOut(cfg, _, { changed }) {
  const t = COUNT[cfg.lang];
  // The example always stands near the end of the month, so there is something to see.
  const month = romeNow().date.slice(0, 7);
  const today = `${month}-25`;
  const months = monthsTo(month, BEFORE.length + 1);
  const since = `${months[0]}-01`;
  const rows = months.flatMap((m, i) => Object.entries(MONTH[cfg.trade]).map(([kind, n]) => ({ month: m, kind, n: Math.round(n * (BEFORE[i] ?? 1)) })));
  const view = () => countView(rows, since, today);

  // ---------- the phone with the website ----------
  $("#phone").innerHTML = `<div class="s-tel s-site"><iframe name="fatto-conto" src="${esc(cfg.demo.site)}" title="${esc(fill(t.demo.site, { name: cfg.name }))}"></iframe><p class="s-plus" role="status"></p></div>
<a class="btn small line s-look" href="#desk"></a>`;
  const plus = $(".s-plus");

  // ---------- what the owner gets on the 1st ----------
  const next = plusDays(today, 10); // a day in the month after
  const note = document.createElement("section");
  note.className = "s-note";
  note.innerHTML = `<h2>${esc(fill(t.demo.next, { month: monthName(next.slice(0, 7), cfg.lang) }))}</h2><div class="s-bub them"><p></p></div>`;
  $(".s-desk").append(note);
  $(".s-desk").classList.add("s-count");

  function draw() {
    const v = view();
    $(".s-look").textContent = fill(t.demo.look, { n: sumOf(v.months.at(-1)) });
    $("p", note).textContent = countNote(cfg.lang, v, month, next);
  }
  addEventListener("message", async (e) => {
    const { tap, again } = e.data || {};
    if (e.origin !== location.origin || !TAPS.includes(tap)) return;
    plus.textContent = again ? t.demo.again : `+1 ${tap === "route" ? t.demo.way : t.kinds[tap]}`;
    plus.className = "s-plus";
    void plus.offsetWidth; // the same words again still move
    plus.classList.add(again ? "again" : "go");
    if (again) return;
    rows.find((r) => r.month === month && r.kind === tap).n++;
    await changed();
    draw();
  });
  draw();

  let v = 0;
  return { view: async () => ({ v: ++v, now: { date: today, minutes: 0 }, count: view() }), act: async () => ({}) };
}
