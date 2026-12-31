// The staff's page. What is on it depends on what the business has switched on
// (cfg.parts): the reminders (desk-remind.js), the customers' cards
// (desk-cards.js) and the monthly count (desk-count.js). This file is the page
// around them: it asks how things are, shows what there is to do, and passes
// every tap to its part.
//
// On a real site everything comes from the server (desk/src/index.js), which
// only answers a phone or computer that was let in. On the example pages a
// small program stands in for the server (cfg.demo.play) and nothing leaves
// the browser.

import { $, esc, cfg, trade, t, ICON, clock, put, head, button, callLink, field, input, say } from "./desk-kit.js";

const root = $("#desk");

// ---------- the server ----------

function server() {
  let seen = "";
  const talk = async (query, body) => {
    try {
      const res = await fetch(`/api/clienti${query}`, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : { cache: "no-store" });
      if (res.status === 204) return { same: true };
      const got = await res.json();
      return res.ok || got.error ? got : { error: "what" };
    } catch {
      return { error: "net" };
    }
  };
  return {
    async view() {
      const got = await talk(seen && page.v ? `?v=${encodeURIComponent(seen)}` : "");
      if (got.v) seen = got.v;
      return got;
    },
    /** by: "who" looks among the people who said yes, "card" among the cards. */
    find: async (text, by = "who") => (await talk(`?${by}=${encodeURIComponent(text)}`)).found || [],
    act: (what, data) => talk("", { ...data, do: what }),
  };
}

// ---------- what the parts share ----------

const page = {
  v: null, // what the server said last
  api: null,
  load,
  /** Does it, then shows how things are now. */
  async act(what, data, tell = true) {
    const got = await page.api.act(what, data);
    if (got.error === "locked") return lock(), got;
    if (got.error && tell) say(t.errors[got.error] || t.errors.what);
    if (!got.error) await load();
    return got;
  },
  /** After something was dealt with the keyboard goes to the title above it. */
  done: async (work) => ((await work), $("#news-h")?.focus()),
};
const parts = await Promise.all(Object.keys(cfg.parts).map(async (name) => (await import(`./desk-${name}.js`)).default(page)));
page.api = cfg.demo ? await (await import(`./${cfg.demo.play}.js`)).tryOut(cfg, t, { changed: () => load(), say }) : server();

// ---------- what the staff have to do ----------

const NEWS_ICON = { yes: ICON.tick, back: ICON.tick, moved: ICON.moved, free: ICON.free, call: ICON.phone, failed: ICON.alert, wrote: ICON.chat, gift: ICON.gift };
const URGENT = ["call", "wrote", "failed"];

function news() {
  const cards = parts.flatMap((p) => p.news?.() || []);
  cards.sort((a, b) => URGENT.includes(b.kind) - URGENT.includes(a.kind));
  return cards.length
    ? `<ul class="d-news">${cards.map((c) => `<li class="n-${c.kind}"><span class="d-sign">${NEWS_ICON[c.kind]}</span><p>${esc(c.text)}</p><div class="acts">${URGENT.includes(c.kind) ? callLink(c.call) : ""}${c.done}</div></li>`).join("")}</ul>`
    : `<p class="d-calm">${ICON.tick}${esc(t.newsNone)}</p>`;
}

function draw() {
  put("news", news());
  for (const p of parts) p.draw();
}

// ---------- everything the staff can tap ----------

const TAP = {
  async leave() {
    await page.api.act("leave", {});
    lock();
  },
  again: () => location.reload(),
};
const SEND = {
  async "open-form"() {
    const got = await page.api.act("open", { code: $("#code").value });
    if (got.error) return lock(t.errors[got.error] || t.errors.what);
    start();
  },
};
Object.assign(TAP, ...parts.map((p) => p.tap));
Object.assign(SEND, ...parts.map((p) => p.send));

root.addEventListener("click", (e) => {
  const b = e.target.closest("[data-do]");
  if (b) TAP[b.dataset.do]?.(b);
});
root.addEventListener("submit", async (e) => {
  e.preventDefault();
  // One tap, one request: the button rests until the answer is there.
  const b = $("button:not([type])", e.target);
  if (b.disabled) return;
  b.disabled = true;
  try {
    await SEND[e.target.id]?.();
  } finally {
    b.disabled = false;
  }
});
root.addEventListener("change", (e) => parts.forEach((p) => p.change?.(e)));
root.addEventListener("input", (e) => page.v && parts.forEach((p) => p.typed?.(e)));

// ---------- the frame, the locked door, and keeping up to date ----------

const face = () => `<img src="${esc(cfg.files || "")}/icon-${trade}.svg" alt="" width="40" height="40">`;

function frame() {
  const lines = parts.flatMap((p) => p.lines || []).filter(Boolean);
  const side = (which) => parts.map((p) => p[which]?.() || "").join("");
  const todo = parts.some((p) => p.news) ? `<section class="d-box d-first">${head(t.news, "news-h")}<div id="news"></div></section>` : "";
  const [left, right] = [todo + side("left"), side("right")];
  root.className = "desk";
  root.innerHTML = `<header class="d-top">${face()}<div><span>${esc(cfg.name)}</span>${head(cfg.title, "", 1)}</div>${cfg.demo ? "" : `<a class="d-link" href="?l=${cfg.lang === "it" ? "en" : "it"}">${esc(t.other)}</a>${button("leave", esc(t.leave), {}, "d-link")}`}</header>
${lines.map((x) => `<p class="d-line">${esc(x)}</p>`).join("")}<p class="d-line" id="lost" role="status" hidden>${esc(t.errors.net)}</p>
<div class="d-in${left && right ? "" : " one"}">${[left, right].filter(Boolean).map((x) => `<div class="d-col">${x}</div>`).join("\n")}</div>
<p class="toast" id="said" role="status" hidden></p>`;
}

function lock(wrong = "") {
  page.v = null;
  root.className = "desk d-lock";
  root.innerHTML = `${face()}<h1 class="d-title">${esc(t.locked.h)}</h1><p>${esc(t.locked.p)}</p><form id="open-form" class="d-form" novalidate>${field("code", t.locked.code, input("code", 'maxlength="12" autocapitalize="characters" spellcheck="false"'))}<p class="missing" role="alert">${esc(wrong)}</p><button class="btn">${esc(t.locked.go)}</button></form>`;
  if (wrong) $("#code").focus();
}

/** Asks how things are now. An open page does this every minute, or more often when one of its parts needs it (pause). */
let lost = 0;
async function load() {
  if (!page.v) return;
  const got = await page.api.view();
  if (!page.v) return;
  if (got.error === "locked") return lock();
  lost = got.error ? lost + 1 : 0;
  $("#lost").hidden = lost < 2;
  if (got.error) return;
  if (!got.same) hear(got);
  draw();
}
function hear(got) {
  page.v = got;
  Object.assign(clock, got.now);
}

async function start() {
  // The code in the link opens the page once; it doesn't stay in the address.
  const key = location.hash.slice(1);
  if (key && !cfg.demo) history.replaceState(null, "", location.pathname + location.search);
  let got = await page.api.view();
  if (got.error === "locked" && key) got = (await page.api.act("open", { code: key })).ok ? await page.api.view() : { error: "code" };
  if (got.error === "locked" || got.error === "code") return lock(got.error === "code" ? t.errors.code : "");
  if (got.error) {
    root.innerHTML = `<div class="desk-wait"><p>${esc(t.errors.net)}</p>${button("again", esc(t.retry))}</div>`;
    return;
  }
  hear(got);
  frame();
  put("news", news());
  for (const p of parts) p.start();
}

await start();
if (!cfg.demo) {
  let last = Date.now();
  setInterval(() => {
    const pause = Math.min(...parts.map((p) => p.pause?.() ?? 60_000));
    if (document.visibilityState !== "visible" || Date.now() - last < pause - 500) return;
    last = Date.now();
    load();
  }, 1000);
  document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && load());
}
