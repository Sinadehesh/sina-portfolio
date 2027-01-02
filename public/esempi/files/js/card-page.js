// The page of a customer's card, on their own phone: /tessera/ for gyms and
// hotels, /libretto/ for garages. Which card this phone has, only its cookie
// says; this program never sees the key, except when the customer wants the
// card on the phone's screen.
//
// What can stand after # in the address:
//   8 letters    the code on the sign at the entrance: the customer is here
//   CARD-KEY     a link that opens one card: from the staff, for a new phone,
//                or from this phone's own screen

import { cardFace } from "./card-face.js";
import { cardWords } from "./card-text.js";
import { compose, whatsapp, fill } from "./message.js";

const LETTERS = "[2-9A-HJKMNP-TV-Z]{8}";
const SIGN = new RegExp(`^${LETTERS}$`);
const LINK = new RegExp(`^${LETTERS}-[0-9a-f]{32}$`);

const cfg = JSON.parse(document.getElementById("cfg").textContent);
const wanted = (navigator.languages || [navigator.language || ""]).map((l) => l.slice(0, 2).toLowerCase());
const lang = wanted.find((l) => cfg.langs.includes(l)) || (cfg.langs.includes("en") ? "en" : cfg.langs[0]);
const w = cardWords(cfg.trade, lang);
document.documentElement.lang = lang;
document.title = `${w.title} | ${cfg.name}`;

async function ask(body) {
  try {
    const res = await fetch("/api/tessera", body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : { cache: "no-store" });
    const got = await res.json();
    return res.ok || got.error ? got : { error: "what" };
  } catch {
    return { error: "net" };
  }
}
const address = (after) => history.replaceState(null, "", location.pathname + location.search + after);

let at = ""; // the code that was scanned, while we ask for a name
let seen = 0; // when the server last said how the card is

const face = cardFace(document.getElementById("card"), {
  trade: cfg.trade, art: document.getElementById("art"), w, gift: cfg.gift[lang] || cfg.gift.it || "", goal: cfg.goal, name: cfg.name,
  links: {
    privacy: cfg.privacy[lang],
    // The staff read Italian: whoever writes in another language sends one line of it along.
    ask(about) {
      const hello = (words) => fill(words.hello, { ...about, name: cfg.name, what: words.the?.[about.kind] });
      return whatsapp(cfg.chat, compose({ hello: hello(w), lines: [], italian: lang === "it" ? null : [["", hello(cardWords(cfg.trade, "it"))]] }));
    },
  },
  tip: !(navigator.standalone || matchMedia("(display-mode: standalone)").matches),
  on: {
    async name(text) {
      const got = await ask({ do: "new", at, name: text });
      if (!got.card && got.error !== "door") return got.error || "what"; // written below the field
      show(got);
    },
    async drop() {
      const got = await ask({ do: "drop" });
      face.empty(got.ok ? "gone" : got.error);
    },
    // A page on the phone's own screen can't read this browser's cookie: while
    // the instructions are open the address carries the key.
    async home(open) {
      const got = open ? await ask({ do: "link" }) : {};
      address(got.link ? `#${got.link}` : "");
    },
    again: () => location.reload(),
  },
});

/** Shows what the server said. */
function show(got) {
  seen = Date.now();
  if (got.card) face.show(got.card, got.done, got.error === "door" ? w.door : "");
  else if (got.ask) face.form();
  else face.empty(got.error || "none");
}

async function start() {
  const key = location.hash.slice(1);
  at = SIGN.test(key) ? key : "";
  const got = await ask(at ? { do: "scan", at } : LINK.test(key) ? { do: "open", card: key } : null);
  // Without a connection it stays in the address, so that "try again" can work.
  if (key && got.error !== "net") address("");
  show(got);
}

/** The card as it is now. A page that is already open doesn't jump when there is no connection. */
async function refresh() {
  const got = await ask();
  if (got.card || got.none) show(got);
}

await start();
addEventListener("hashchange", () => location.hash.length > 1 && start());
// Back on the screen after a while: yesterday's visit is not today's.
document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && face.card && Date.now() - seen > 60_000 && refresh());
// A reward is on the screen: when the staff have given it, the page says so by itself.
let waited = 0;
setInterval(() => {
  if (!face.card?.ready) waited = 0;
  else if (document.visibilityState === "visible" && waited++ < 120) refresh();
}, 5000);
