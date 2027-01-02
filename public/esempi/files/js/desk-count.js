// The part of the staff's page with the monthly count: the number of one
// month, large, where it came from, and a bar for each month to choose it
// with. The numbers and the words are in count.js.

import { ASKS, COUNT, sumOf, monthName, inMonth, beganIn, routeLine } from "./count.js";
import { fill } from "./message.js";
import { $, $$, esc, cfg, today, put, head, button } from "./desk-kit.js";

const { lang } = cfg;
const t = COUNT[lang];

export default function count(page) {
  let chosen = ""; // the month on show; "" is the one running now
  const tall = {}; // how tall each month's bar was, so that it grows from there
  let before = null; // the big number shown last, to see that it went up

  const bar = (m, on) =>
    button("c-month", `<b>${sumOf(m)}</b><i></i><span>${esc(monthName(m.month, lang, "short"))}</span>`, { month: m.month }, "c-bar", ` aria-pressed="${on}" aria-label="${esc(fill(t.bar, { month: monthName(m.month, lang), n: sumOf(m) }))}"`);

  function draw() {
    const { since, months } = page.v.count;
    const m = months.find((x) => x.month === chosen) || months.at(-1);
    const n = sumOf(m);
    const when = inMonth(m.month, lang);
    const up = before?.month === m.month && n > before.n;
    before = { month: m.month, n };
    // WhatsApp and the phone are on every site; email and online booking only show where they were used.
    const kinds = ASKS.filter((k) => m[k] || k === "chat" || k === "call");
    const fresh = put("count", `<p class="c-big"><b${up ? ' class="up"' : ""}>${n}</b> <span>${esc(today().startsWith(m.month) ? fill(t.soFar, { in: when }) : when)}</span></p>
<ul class="c-kinds">${kinds.map((k) => `<li><b>${m[k] || 0}</b> ${esc(t.kinds[k])}</li>`).join("")}</ul>
${months.length > 1 ? `<div class="c-bars" role="group" aria-label="${esc(t.bars)}">${months.map((x) => bar(x, x === m)).join("")}</div>` : ""}
${[routeLine(m, lang), beganIn(since, m.month, lang)].filter(Boolean).map((x) => `<p>${esc(x)}</p>`).join("")}<p class="hint">${esc(cfg.demo ? t.note : `${t.note} ${t.own}`)}</p>`);
    if (!fresh) return;
    const most = Math.max(1, ...months.map(sumOf));
    for (const b of $$(".c-bar", $("#count"))) {
      const { month } = b.dataset;
      b.style.setProperty("--h", tall[month] ?? 0);
      void b.offsetHeight; // drawn as it was, then it grows
      tall[month] = sumOf(months.find((x) => x.month === month)) / most;
      b.style.setProperty("--h", tall[month]);
    }
  }

  return {
    right: () => `<section class="d-box">${head(t.h)}<div id="count"></div></section>`,
    start: draw,
    draw,
    tap: {
      "c-month": (b) => {
        chosen = b.dataset.month;
        draw();
      },
    },
  };
}
